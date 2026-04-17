package com.zerobite

import android.app.Application
import androidx.room.Room
import com.zerobite.data.local.AppDatabase

class MainApplication : Application() {

    lateinit var database: AppDatabase

    override fun onCreate() {
        super.onCreate()
        // Initialize the Room database
        database = Room.databaseBuilder(
            applicationContext,
            AppDatabase::class.java,
            "zero_bite_database"
        ).build()
    }
}