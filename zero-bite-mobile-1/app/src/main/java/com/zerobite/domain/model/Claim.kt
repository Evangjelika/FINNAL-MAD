package com.zerobite.domain.model

data class Claim(
    val userId: String,
    val foodId: String,
    val foodName: String,
    val discount: Int,
    val isFreeFood: Boolean,
    val qrCode: String,
    val status: ClaimStatus,
    val claimDate: String,
    val completedDate: String? = null,
    val expiresAt: String
)

enum class ClaimStatus {
    PENDING,
    COMPLETED,
    EXPIRED,
    CANCELLED
}