import com.zerobite.data.repository.MainRepository
import com.zerobite.domain.model.User
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

class GetEligibilityUseCase(private val mainRepository: MainRepository) {

    fun execute(userId: String): Flow<User?> {
        return mainRepository.getUserById(userId).map { user ->
            user?.let {
                // Logic to determine eligibility based on user data
                it.copy(eligibilityStatus = determineEligibility(it))
            }
        }
    }

    private fun determineEligibility(user: User): String {
        return when {
            user.income < 20000 -> "Eligible"
            user.income < 50000 -> "Limited Access"
            else -> "Not Eligible"
        }
    }
}