package com.zerobite.domain.model

data class User(
    val email: String,
    val name: String,
    val phone: String,
    val income: Double,
    val dependents: Int,
    val employmentStatus: EmploymentStatus,
    val location: String,
    val latitude: Double,
    val longitude: Double,
    val eligibilityStatus: EligibilityStatus,
    val eligibilityScore: Double,
    val claimCount: Int,
    val totalFoodClaimed: Double,
    val createdAt: String,
    val lastUpdated: String
)

enum class EmploymentStatus {
    EMPLOYED,
    UNEMPLOYED,
    PART_TIME,
    SELF_EMPLOYED
}

enum class EligibilityStatus {
    ELIGIBLE,
    LIMITED_ACCESS,
    NOT_ELIGIBLE
}