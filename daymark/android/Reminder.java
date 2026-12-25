package in.daymark.planner;
import android.app.*;
import android.content.*;
import android.os.Build;
import java.util.Calendar;

public class Reminder extends BroadcastReceiver {
    static final String CHANNEL="tasks", RING="in.daymark.planner.RING";
    static final int FLAGS=PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE;
    static SharedPreferences prefs(Context c){return c.getSharedPreferences("study",0);}
    static NotificationManager manager(Context c){return c.getSystemService(NotificationManager.class);}
    static void channel(Context c){
        if(Build.VERSION.SDK_INT>=26)
            manager(c).createNotificationChannel(new NotificationChannel(CHANNEL,"Daily task reminder",NotificationManager.IMPORTANCE_DEFAULT));
    }
    static boolean allowed(Context c){
        if(Build.VERSION.SDK_INT>=24 && !manager(c).areNotificationsEnabled())return false;
        if(Build.VERSION.SDK_INT>=26){
            NotificationChannel ch=manager(c).getNotificationChannel(CHANNEL);
            if(ch!=null && ch.getImportance()==0)return false;
        }
        return Build.VERSION.SDK_INT<33 || c.checkSelfPermission("android.permission.POST_NOTIFICATIONS")==0;
    }
    static void schedule(Context c){
        AlarmManager a=c.getSystemService(AlarmManager.class);
        PendingIntent pi=PendingIntent.getBroadcast(c,10,new Intent(c,Reminder.class).setAction(RING),FLAGS);
        a.cancel(pi);
        int m=prefs(c).getInt("minute",-1);
        if(m<0){manager(c).cancel(7);return;}
        Calendar next=Calendar.getInstance();
        next.set(Calendar.HOUR_OF_DAY,m/60);
        next.set(Calendar.MINUTE,m%60);
        next.set(Calendar.SECOND,0);
        next.set(Calendar.MILLISECOND,0);
        if(next.getTimeInMillis()<=System.currentTimeMillis())next.add(Calendar.DATE,1);
        a.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,next.getTimeInMillis(),pi);
    }
    static void show(Context c,boolean test){
        channel(c);
        if(!allowed(c))return;
        Notification.Builder b=Build.VERSION.SDK_INT>=26?new Notification.Builder(c,CHANNEL):new Notification.Builder(c);
        Intent open=new Intent(c,Main.class).addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP|Intent.FLAG_ACTIVITY_SINGLE_TOP);
        b.setSmallIcon(R.drawable.check).setContentTitle(test?"Reminders are ready":"Your daily to-do list")
         .setContentText(test?"Your Daymark test notification.":"Review your tasks and choose what to do next.")
         .setAutoCancel(true).setContentIntent(PendingIntent.getActivity(c,1,open,FLAGS));
        if(Build.VERSION.SDK_INT<26)b.setDefaults(Notification.DEFAULT_SOUND);
        manager(c).notify(7,b.build());
    }
    public void onReceive(Context c,Intent i){
        schedule(c);
        if(RING.equals(i.getAction()) && prefs(c).getInt("minute",-1)>=0)show(c,false);
    }
}
