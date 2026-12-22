package com.darfintuntas.app;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.content.res.ColorStateList;
import android.graphics.Color;
import android.graphics.Typeface;
import android.net.Uri;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;

import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Darfin Tuntas Android shell. The content stays on the official website so
 * every deploy updates the app automatically; the native layer adds splash,
 * progress, error recovery, file import/export and back handling.
 */
public class MainActivity extends Activity {
    private static final String START_URL = "https://darfin-tuntas.pages.dev/";
    private static final String HOST = "darfin-tuntas.pages.dev";
    private static final int REQ_FILE = 1001;
    private static final int REQ_SAVE = 1002;
    private static final int BRAND = Color.parseColor("#5B3DF5");
    private static final int SURFACE = Color.parseColor("#FFF9F0");
    private static final int MIN_CHROME_MAJOR = 105;

    private WebView web;
    private ProgressBar progress;
    private View splash;
    private View errorView;
    private ValueCallback<Uri[]> fileCallback;
    private String pendingSaveText;
    private long lastBackPress;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(SURFACE);

        LinearLayout column = new LinearLayout(this);
        column.setOrientation(LinearLayout.VERTICAL);

        progress = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        progress.setMax(100);
        progress.setProgressTintList(ColorStateList.valueOf(BRAND));
        progress.setVisibility(View.GONE);
        column.addView(progress, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(3)));

        web = new WebView(this);
        web.setBackgroundColor(SURFACE);
        column.addView(web, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        root.addView(column, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

        splash = buildSplash();
        root.addView(splash, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

        errorView = buildErrorView();
        errorView.setVisibility(View.GONE);
        root.addView(errorView, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

        setContentView(root);
        configureWebView();
        int chromeMajor = chromeMajor();
        if (chromeMajor == 0 || chromeMajor >= MIN_CHROME_MAJOR) {
            web.loadUrl(START_URL);
        } else {
            showCompat();
        }
    }

    private int chromeMajor() {
        Matcher matcher = Pattern.compile("Chrome/(\\d+)").matcher(WebSettings.getDefaultUserAgent(this));
        return matcher.find() ? Integer.parseInt(matcher.group(1)) : 0;
    }

    private void showCompat() {
        splash.setVisibility(View.GONE);
        progress.setVisibility(View.GONE);

        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setPadding(dp(28), dp(28), dp(28), dp(28));
        box.setBackgroundColor(SURFACE);

        TextView title = new TextView(this);
        title.setText("WebView perlu diperbarui");
        title.setTextSize(22);
        title.setTextColor(Color.parseColor("#1F1A2E"));
        title.setTypeface(Typeface.DEFAULT_BOLD);
        title.setGravity(Gravity.CENTER);
        box.addView(title);

        TextView message = new TextView(this);
        message.setText("Perbarui Android System WebView dari Play Store, atau buka Darfin Tuntas di browser.");
        message.setTextSize(15);
        message.setTextColor(Color.parseColor("#6B6478"));
        message.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams messageParams = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        messageParams.topMargin = dp(8);
        box.addView(message, messageParams);

        Button open = new Button(this);
        open.setText("Buka di browser");
        open.setOnClickListener((v) -> startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(START_URL))));
        LinearLayout.LayoutParams openParams = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        openParams.topMargin = dp(18);
        box.addView(open, openParams);

        setContentView(box);
    }

    private void configureWebView() {
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setAllowFileAccess(false);
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);

        web.addJavascriptInterface(new SaveBridge(), "DarfinAndroid");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (!request.isForMainFrame()) return false;
                Uri url = request.getUrl();
                if (HOST.equals(url.getHost())) return false;
                startActivity(new Intent(Intent.ACTION_VIEW, url));
                return true;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                progress.setVisibility(View.GONE);
                hideSplash();
                injectSaveBridge();
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request.isForMainFrame()) showError();
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onProgressChanged(WebView view, int newProgress) {
                progress.setVisibility(newProgress >= 100 ? View.GONE : View.VISIBLE);
                progress.setProgress(newProgress);
            }

            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = callback;

                String type = "*/*";
                String[] accept = params.getAcceptTypes();
                if (accept != null && accept.length > 0 && accept[0] != null) {
                    String first = accept[0].split(",")[0].trim();
                    if (first.contains("/")) type = first;
                }

                Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType(type);
                try {
                    startActivityForResult(Intent.createChooser(intent, "Pilih file"), REQ_FILE);
                    return true;
                } catch (Exception e) {
                    fileCallback = null;
                    return false;
                }
            }
        });
    }

    /**
     * The web export creates a blob URL and clicks an anchor. WebView cannot
     * download that, so route it to the native save dialog instead.
     */
    private void injectSaveBridge() {
        String js =
            "(function(){if(window.__darfinSave)return;window.__darfinSave=true;" +
            "var click=HTMLAnchorElement.prototype.click;" +
            "HTMLAnchorElement.prototype.click=function(){" +
            "try{if(this.href&&this.href.indexOf('blob:')===0&&window.DarfinAndroid){" +
            "var name=this.download||'darfin-tuntas.json';" +
            "fetch(this.href).then(function(r){return r.text()}).then(function(t){" +
            "DarfinAndroid.saveText(name,'application/json',t)});return;}}catch(e){}" +
            "return click.apply(this,arguments);};})();";
        web.evaluateJavascript(js, null);
    }

    public class SaveBridge {
        @JavascriptInterface
        public void saveText(String name, String mime, final String text) {
            runOnUiThread(() -> {
                pendingSaveText = text;
                Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType(mime == null || mime.isEmpty() ? "application/json" : mime);
                intent.putExtra(Intent.EXTRA_TITLE, name == null ? "darfin-tuntas.json" : name);
                try {
                    startActivityForResult(intent, REQ_SAVE);
                } catch (Exception e) {
                    pendingSaveText = null;
                    Toast.makeText(MainActivity.this, "Tidak ada aplikasi penyimpan file.", Toast.LENGTH_SHORT).show();
                }
            });
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_FILE) {
            if (fileCallback == null) return;
            Uri[] result = null;
            if (resultCode == RESULT_OK && data != null && data.getData() != null) {
                result = new Uri[] { data.getData() };
            }
            fileCallback.onReceiveValue(result);
            fileCallback = null;
        } else if (requestCode == REQ_SAVE) {
            if (resultCode == RESULT_OK && data != null && data.getData() != null && pendingSaveText != null) {
                try (OutputStream out = getContentResolver().openOutputStream(data.getData())) {
                    out.write(pendingSaveText.getBytes(StandardCharsets.UTF_8));
                    Toast.makeText(this, "File tersimpan.", Toast.LENGTH_SHORT).show();
                } catch (Exception e) {
                    Toast.makeText(this, "Gagal menyimpan file.", Toast.LENGTH_SHORT).show();
                }
            }
            pendingSaveText = null;
        }
    }

    private View buildSplash() {
        FrameLayout overlay = new FrameLayout(this);
        overlay.setBackgroundColor(BRAND);

        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER_HORIZONTAL);

        ImageView logo = new ImageView(this);
        logo.setImageResource(R.mipmap.ic_launcher);
        logo.setScaleType(ImageView.ScaleType.FIT_CENTER);
        box.addView(logo, new LinearLayout.LayoutParams(dp(96), dp(96)));

        TextView title = new TextView(this);
        title.setText("Darfin Tuntas");
        title.setTextColor(Color.WHITE);
        title.setTextSize(26);
        title.setTypeface(Typeface.create("sans-serif-black", Typeface.BOLD));
        LinearLayout.LayoutParams titleParams = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        titleParams.topMargin = dp(18);
        box.addView(title, titleParams);

        TextView subtitle = new TextView(this);
        subtitle.setText("Belajar terarah, ujian tuntas.");
        subtitle.setTextColor(Color.parseColor("#E9E4FF"));
        subtitle.setTextSize(14);
        LinearLayout.LayoutParams subtitleParams = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        subtitleParams.topMargin = dp(6);
        box.addView(subtitle, subtitleParams);

        overlay.addView(box, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.CENTER));
        return overlay;
    }

    private View buildErrorView() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setPadding(dp(28), dp(28), dp(28), dp(28));
        box.setBackgroundColor(SURFACE);

        TextView title = new TextView(this);
        title.setText("Tidak dapat memuat halaman");
        title.setTextSize(22);
        title.setTextColor(Color.parseColor("#1F1A2E"));
        title.setTypeface(Typeface.DEFAULT_BOLD);
        title.setGravity(Gravity.CENTER);
        box.addView(title);

        TextView message = new TextView(this);
        message.setText("Periksa koneksi internet, lalu coba lagi.");
        message.setTextSize(15);
        message.setTextColor(Color.parseColor("#6B6478"));
        message.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams messageParams = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        messageParams.topMargin = dp(8);
        box.addView(message, messageParams);

        Button retry = new Button(this);
        retry.setText("Coba lagi");
        retry.setOnClickListener((v) -> {
            errorView.setVisibility(View.GONE);
            resetSplash();
            web.loadUrl(START_URL);
        });
        LinearLayout.LayoutParams retryParams = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        retryParams.topMargin = dp(18);
        box.addView(retry, retryParams);
        return box;
    }

    private void hideSplash() {
        splash.animate()
            .alpha(0f)
            .setDuration(220)
            .withEndAction(() -> splash.setVisibility(View.GONE))
            .start();
    }

    private void resetSplash() {
        splash.animate().cancel();
        splash.setAlpha(1f);
        splash.setVisibility(View.VISIBLE);
        progress.setVisibility(View.VISIBLE);
    }

    private void showError() {
        progress.setVisibility(View.GONE);
        splash.setVisibility(View.GONE);
        errorView.setVisibility(View.VISIBLE);
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) {
            web.goBack();
            return;
        }
        long now = System.currentTimeMillis();
        if (now - lastBackPress < 2000) {
            super.onBackPressed();
            return;
        }
        lastBackPress = now;
        Toast.makeText(this, "Tekan sekali lagi untuk keluar.", Toast.LENGTH_SHORT).show();
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }
}
