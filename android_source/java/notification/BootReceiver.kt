package com.example.gramavaxi.notification

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.WorkManager
import com.example.gramavaxi.worker.VaccineReminderWorker

class BootReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Intent.ACTION_BOOT_COMPLETED) {
            // Reschedule persistent alarms or workers
            val request = OneTimeWorkRequestBuilder<VaccineReminderWorker>().build()
            WorkManager.getInstance(context).enqueue(request)
        }
    }
}
