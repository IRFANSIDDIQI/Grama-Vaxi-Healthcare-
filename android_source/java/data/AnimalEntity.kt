package com.example.gramavaxi.data

import androidx.room.Entity
import androidx.room.PrimaryKey
import androidx.room.TypeConverters

@Entity(tableName = "animals")
data class AnimalEntity(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val name: String,
    val breed: String,
    val age: Int,
    val type: String,           // Sheep, Goat, Cattle
    val photoPath: String?,     // Local URI to the photo
    val lastVaccineDate: Long,
    val nextVaccineDate: Long,  // Timestamp for scheduling
    val healthScore: Int = 100
)
