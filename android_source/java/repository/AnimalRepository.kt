package com.example.gramavaxi.repository

import com.example.gramavaxi.data.AnimalDao
import com.example.gramavaxi.data.AnimalEntity
import kotlinx.coroutines.flow.Flow

class AnimalRepository(private val animalDao: AnimalDao) {

    val allAnimals: Flow<List<AnimalEntity>> = animalDao.getAllAnimals()

    suspend fun insert(animal: AnimalEntity) {
        animalDao.insertAnimal(animal)
    }

    suspend fun delete(animal: AnimalEntity) {
        animalDao.deleteAnimal(animal)
    }

    suspend fun getAnimalById(id: Int): AnimalEntity? {
        return animalDao.getAnimalById(id)
    }
}
