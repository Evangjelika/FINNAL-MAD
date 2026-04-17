package com.zerobite.domain.model

data class Food(
    val id: String,
    val name: String,
    val category: FoodCategory,
    val latitude: Double,
    val longitude: Double,
    val address: String,
    val phone: String,
    val discount: Int,
    val freeFood: Boolean,
    val description: String,
    val imageUrl: String,
    val createdAt: String,
    val updatedAt: String
)

enum class FoodCategory {
    RESTAURANT,
    SUPERMARKET
}