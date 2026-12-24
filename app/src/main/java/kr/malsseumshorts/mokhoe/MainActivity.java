package kr.malsseumshorts.mokhoe;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ContentUris;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.CalendarContract;
import android.speech.RecognizerIntent;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;

/**
 * 목회지기 안드로이드 앱
 * - mokhoe.malsseumshorts.kr 화면을 그대로 보여 줍니다.
 * - 휴대폰에 있는 모든 달력(삼성 캘린더, 구글, 네이버 등)의 일정을 '읽기만' 해서 화면에 넘겨 줍니다.
 *   (일정을 고치거나 지우지 않고, 휴대폰 밖으로 보내지 않습니다.)
 *   여러 날 이어지는 일정은 끝나는 날(e)도 함께 넘겨 줍니다.
 * - 음성 입력(말하기)과 음성 대답(AI 목회비서가 소리로 읽어 주기)을 휴대폰 기능으로 처리합니다.
 */
public class MainActivity extends Activity {
    private static final String HOME = "https://mokhoe.malsseumshorts.kr/?app=android";
    private static final String HOST = "mokhoe.malsseumshorts.kr";
    private static final int REQ_CAL = 7001;
    private static final int REQ_VOICE = 7002;
    private WebView web;
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        setContentView(web);

        WebSettings ws = web.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setTextZoom(100);
        ws.setUserAgentString(ws.getUserAgentString() + " MokhoeApp/1.1");

        // 음성 대답: 휴대폰의 글 읽어 주기(TTS) 엔진을 한국어로 준비
        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS) {
                int r = tts.setLanguage(Locale.KOREAN);
                ttsReady = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
            }
        });

        web.addJavascriptInterface(new Bridge(), "MokhoeAndroid");
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                String scheme = u.getScheme() == null ? "" : u.getScheme();
                // 목회지기 화면 안의 이동은 앱 안에서
                if ((scheme.equals("https") || scheme.equals("http")) && HOST.equals(u.getHost())) {
                    return false;
                }
                // 지도·전화·문자·카톡 등 바깥 주소는 휴대폰의 다른 앱으로 엽니다
                try {
                    if (scheme.equals("intent")) {
                        Intent it = Intent.parseUri(u.toString(), Intent.URI_INTENT_SCHEME);
                        startActivity(it);
                    } else {
                        startActivity(new Intent(Intent.ACTION_VIEW, u));
                    }
                } catch (Exception e) {
                    // 열 수 있는 앱이 없으면 무시
                }
                return true;
            }
        });

        if (savedInstanceState != null) {
            web.restoreState(savedInstanceState);
        } else {
            web.loadUrl(HOME);
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        web.saveState(outState);
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) {
            web.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (tts != null) tts.stop(); // 앱을 벗어나면 읽기를 멈춥니다
    }

    @Override
    protected void onDestroy() {
        if (tts != null) {
            tts.stop();
            tts.shutdown();
        }
        super.onDestroy();
    }

    private boolean hasCalPerm() {
        return Build.VERSION.SDK_INT < 23
                || checkSelfPermission(Manifest.permission.READ_CALENDAR) == PackageManager.PERMISSION_GRANTED;
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_CAL) {
            boolean ok = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            web.evaluateJavascript("window.onMokhoePerm&&window.onMokhoePerm(" + ok + ")", null);
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_VOICE) {
            String text = "";
            if (resultCode == RESULT_OK && data != null) {
                ArrayList<String> r = data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
                if (r != null && !r.isEmpty()) text = r.get(0);
            }
            web.evaluateJavascript("window.onMokhoeVoice&&window.onMokhoeVoice(" + JSONObject.quote(text) + ")", null);
        }
    }

    /** 화면(자바스크립트)에서 부르는 창구: window.MokhoeAndroid */
    private class Bridge {
        @JavascriptInterface
        public boolean hasCalendarPermission() {
            return hasCalPerm();
        }

        @JavascriptInterface
        public void requestCalendarPermission() {
            runOnUiThread(() -> {
                if (hasCalPerm()) {
                    web.evaluateJavascript("window.onMokhoePerm&&window.onMokhoePerm(true)", null);
                } else if (Build.VERSION.SDK_INT >= 23) {
                    requestPermissions(new String[]{Manifest.permission.READ_CALENDAR}, REQ_CAL);
                }
            });
        }

        /** 음성 입력: 휴대폰의 음성 인식 창을 띄우고, 결과를 window.onMokhoeVoice(글자)로 돌려줍니다. */
        @JavascriptInterface
        public void startVoice() {
            runOnUiThread(() -> {
                Intent it = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                it.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                it.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "ko-KR");
                it.putExtra(RecognizerIntent.EXTRA_PROMPT, "말씀하세요");
                try {
                    startActivityForResult(it, REQ_VOICE);
                } catch (ActivityNotFoundException e) {
                    web.evaluateJavascript("window.onMokhoeVoice&&window.onMokhoeVoice(null)", null);
                }
            });
        }

        /** 음성 대답이 가능한지 (한국어 읽기 엔진이 준비됐는지) */
        @JavascriptInterface
        public boolean canSpeak() {
            return ttsReady;
        }

        /** 음성 대답: 글을 한국어로 소리 내어 읽어 줍니다. */
        @JavascriptInterface
        public void speak(String text) {
            if (tts == null || text == null || text.trim().isEmpty()) return;
            String t = text.length() > 3000 ? text.substring(0, 3000) : text;
            tts.speak(t, TextToSpeech.QUEUE_ADD, null, "mokhoe-" + System.nanoTime());
        }

        /** 읽던 것을 멈춥니다. */
        @JavascriptInterface
        public void stopSpeak() {
            if (tts != null) tts.stop();
        }

        /**
         * from~to(밀리초) 사이의 모든 일정. 반복 일정도 날짜별로 펼쳐서 돌려줍니다.
         * 여러 날 이어지는 일정(수련회·출장 등)은 끝나는 날을 "e"에 넣어 줍니다.
         */
        @JavascriptInterface
        public String getEvents(double fromMs, double toMs) {
            JSONArray out = new JSONArray();
            if (!hasCalPerm()) return out.toString();
            Uri.Builder b = CalendarContract.Instances.CONTENT_URI.buildUpon();
            ContentUris.appendId(b, (long) fromMs);
            ContentUris.appendId(b, (long) toMs);
            String[] proj = {
                    CalendarContract.Instances.EVENT_ID,
                    CalendarContract.Instances.BEGIN,
                    CalendarContract.Instances.ALL_DAY,
                    CalendarContract.Instances.TITLE,
                    CalendarContract.Instances.EVENT_LOCATION,
                    CalendarContract.Instances.DESCRIPTION,
                    CalendarContract.Instances.CALENDAR_DISPLAY_NAME,
                    CalendarContract.Instances.END
            };
            SimpleDateFormat dLocal = new SimpleDateFormat("yyyy-MM-dd", Locale.KOREA);
            SimpleDateFormat tLocal = new SimpleDateFormat("HH:mm", Locale.KOREA);
            SimpleDateFormat dUtc = new SimpleDateFormat("yyyy-MM-dd", Locale.KOREA);
            dUtc.setTimeZone(TimeZone.getTimeZone("UTC")); // 종일 일정은 UTC 자정 기준으로 저장됨
            Cursor c = null;
            try {
                c = getContentResolver().query(b.build(), proj,
                        CalendarContract.Instances.VISIBLE + "=1", null,
                        CalendarContract.Instances.BEGIN + " ASC");
                if (c != null) {
                    while (c.moveToNext() && out.length() < 3000) {
                        long id = c.getLong(0);
                        long begin = c.getLong(1);
                        boolean allDay = c.getInt(2) == 1;
                        long end = c.isNull(7) ? begin : c.getLong(7);
                        String d = allDay ? dUtc.format(new Date(begin)) : dLocal.format(new Date(begin));
                        JSONObject o = new JSONObject();
                        o.put("id", id + "@" + begin);
                        o.put("d", d);
                        o.put("t", allDay ? "" : tLocal.format(new Date(begin)));
                        o.put("s", nz(c.getString(3)));
                        o.put("p", nz(c.getString(4)));
                        o.put("m", nz(c.getString(5)));
                        o.put("cal", nz(c.getString(6)));
                        // 끝나는 날: 끝 시각은 '그 다음 순간'이라서 1분 빼고 날짜를 봅니다
                        // (종일 일정은 다음 날 0시가 끝, 저녁 일정이 밤 12시에 끝나도 그날로)
                        if (end > begin) {
                            long last = end - 60000L;
                            if (last < begin) last = begin;
                            String endD = allDay ? dUtc.format(new Date(last)) : dLocal.format(new Date(last));
                            if (endD.compareTo(d) > 0) o.put("e", endD);
                        }
                        out.put(o);
                    }
                }
            } catch (Exception e) {
                // 읽지 못하면 빈 목록
            } finally {
                if (c != null) c.close();
            }
            return out.toString();
        }
    }

    private static String nz(String s) {
        return s == null ? "" : s;
    }
}
