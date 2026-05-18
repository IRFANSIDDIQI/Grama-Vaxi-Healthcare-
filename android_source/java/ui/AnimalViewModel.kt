package com.example.gramavaxi.ui

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.gramavaxi.data.AnimalEntity
import com.example.gramavaxi.repository.AnimalRepository
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.launch

class AnimalViewModel(private val repository: AnimalRepository) : ViewModel() {

    val allAnimals: Flow<List<AnimalEntity>> = repository.allAnimals

    fun insert(animal: AnimalEntity) = viewModelScope.launch {
        repository.insert(animal)
        // Schedule worker here
    }

    fun delete(animal: AnimalEntity) = viewModelScope.launch {
        repository.delete(animal)
    }
}
