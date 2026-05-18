package com.example.gramavaxi.ui

import android.os.Bundle
import androidx.activity.viewModels
import androidx.appcompat.app.AppCompatActivity
import androidx.lifecycle.lifecycleScope
import com.example.gramavaxi.databinding.ActivityMainBinding
import kotlinx.coroutines.launch

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding
    private val viewModel: AnimalViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setupUI()
        observeData()
    }

    private fun setupUI() {
        binding.btnAddAnimal.setOnClickListener {
            // Show registration dialog
            showRegisterDialog()
        }

        binding.btnReportDisease.setOnClickListener {
            // Start AI Analysis workflow
            startDiseaseReport()
        }
    }

    private fun observeData() {
        lifecycleScope.launch {
            viewModel.allAnimals.collect { animals ->
                // Update RecyclerView or Dashboard
            }
        }
    }

    private fun showRegisterDialog() {
        // Implementation for the Register Animal form
    }

    private fun startDiseaseReport() {
        // Implementation for sending symptoms to Gemini API via Retrofit/SDK
    }
}
