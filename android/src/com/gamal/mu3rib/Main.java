package com.gamal.mu3rib;
import android.app.Activity;import android.os.Bundle;import android.webkit.*;import android.view.KeyEvent;
public class Main extends Activity{
WebView w;
@Override protected void onCreate(Bundle b){super.onCreate(b);
w=new WebView(this);setContentView(w);
WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);
s.setAllowFileAccess(false);s.setAllowContentAccess(false);s.setBlockNetworkLoads(true);
w.setWebViewClient(new WebViewClient());
w.loadUrl("file:///android_asset/index.html");}
@Override public boolean onKeyDown(int k,KeyEvent e){if(k==KeyEvent.KEYCODE_BACK&&w.canGoBack()){w.goBack();return true;}return super.onKeyDown(k,e);}
}
