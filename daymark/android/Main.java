package in.daymark.planner;
import android.app.*;
import android.os.*;
import android.content.*;
import android.webkit.*;
import android.net.Uri;
import android.provider.Settings;
public class Main extends Activity {
    WebView w;
    int pending=-2;
    public void onCreate(Bundle b){
        super.onCreate(b);
        getWindow().setStatusBarColor(0xff131518);
        getWindow().setNavigationBarColor(0xff131518);
        Reminder.channel(this);
        Reminder.schedule(this);
        w=new WebView(this);
        WebSettings s=w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setBlockNetworkLoads(true);
        w.setBackgroundColor(0xff131518);
        w.setWebChromeClient(new WebChromeClient());
        w.setWebViewClient(new WebViewClient(){
            public boolean shouldOverrideUrlLoading(WebView v,String u){return true;}
            public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}
        });
        w.addJavascriptInterface(new Bridge(),"Device");
        setContentView(w);
        w.loadUrl("file:///android_asset/index.html");
    }
    public final class Bridge {
        @JavascriptInterface public int minute(){return Reminder.prefs(Main.this).getInt("minute",-1);}
        @JavascriptInterface public boolean allowed(){return Reminder.allowed(Main.this);}
        @JavascriptInterface public void settings(){
            runOnUiThread(()->startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,Uri.parse("package:"+getPackageName()))));
        }
        @JavascriptInterface public void save(int m){
            if(m< -2 || m>=1440)return;
            runOnUiThread(()->{
                pending=m;
                if(m!=-1 && Build.VERSION.SDK_INT>=33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS")!=0)
                    requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"},42);
                else applyReminder();
            });
        }
    }
    void applyReminder(){
        if(pending!=-1 && !Reminder.allowed(this)){js("result(-3)");return;}
        if(pending==-2)Reminder.show(this,true);
        else {
            Reminder.prefs(this).edit().putInt("minute",pending).apply();
            Reminder.schedule(this);
        }
        js("result("+pending+")");
    }
    public void onRequestPermissionsResult(int code,String[] p,int[] g){
        super.onRequestPermissionsResult(code,p,g);
        if(code==42)applyReminder();
    }
    void js(String s){w.evaluateJavascript(s,null);}
    public void onResume(){super.onResume();w.onResume();js("window.syncBell && syncBell()");}
    public void onPause(){w.onPause();super.onPause();}
    public void onDestroy(){w.destroy();super.onDestroy();}
}
