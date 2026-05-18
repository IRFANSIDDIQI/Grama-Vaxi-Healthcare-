package com.example.gramavaxi.ui.adapters

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.example.gramavaxi.data.AnimalEntity
import com.example.gramavaxi.databinding.ItemAnimalBinding

class AnimalAdapter(private var animals: List<AnimalEntity>) : RecyclerView.Adapter<AnimalAdapter.ViewHolder>() {

    class ViewHolder(val binding: ItemAnimalBinding) : RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
        val binding = ItemAnimalBinding.inflate(LayoutInflater.from(parent.context), parent, false)
        return ViewHolder(binding)
    }

    override fun onBindViewHolder(holder: ViewHolder, position: Int) {
        val animal = animals[position]
        holder.binding.txtName.text = animal.name
        holder.binding.txtBreed.text = animal.breed
    }

    override fun getItemCount() = animals.size

    fun updateData(newAnimals: List<AnimalEntity>) {
        animals = newAnimals
        notifyDataSetChanged()
    }
}
