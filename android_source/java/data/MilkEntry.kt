package com.example.gramavaxi.data

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "milk_entries")
data class MilkEntry(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val animalId: Int,
    val date: Long,
    val volume: Double,      // Liters
    val timeOfDay: String    // Morning/Evening
)
