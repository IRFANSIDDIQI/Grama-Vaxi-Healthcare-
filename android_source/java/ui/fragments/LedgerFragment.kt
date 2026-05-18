package com.example.gramavaxi.ui.fragments

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import com.example.gramavaxi.databinding.FragmentLedgerBinding

class LedgerFragment : Fragment() {
    private lateinit var binding: FragmentLedgerBinding

    override fun onCreateView(inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?): View {
        binding = FragmentLedgerBinding.inflate(inflater, container, false)
        return binding.root
    }
}
