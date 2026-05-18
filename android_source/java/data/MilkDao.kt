package com.example.gramavaxi.data

import androidx.room.*

@Dao
interface MilkDao {
    @Query("SELECT * FROM milk_entries WHERE animalId = :animalId ORDER BY date DESC")
    fun getMilkForAnimal(animalId: Int): kotlinx.coroutines.flow.Flow<List<MilkEntry>>

    @Insert
    suspend fun insertMilk(entry: MilkEntry)

    @Query("SELECT AVG(volume) FROM milk_entries WHERE animalId = :animalId")
    suspend fun getAverageYield(animalId: Int): Double?
}
