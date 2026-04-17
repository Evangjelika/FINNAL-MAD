import com.zerobite.data.local.AppDatabase
import com.zerobite.data.remote.ApiService
import com.zerobite.domain.model.Claim
import com.zerobite.domain.model.Food
import com.zerobite.domain.model.User
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

class MainRepository(
    private val apiService: ApiService,
    private val appDatabase: AppDatabase
) {
    suspend fun getUser(userId: String): User? {
        return withContext(Dispatchers.IO) {
            appDatabase.userDao().getUserById(userId) ?: apiService.getUser(userId)
        }
    }

    suspend fun getFoodList(): List<Food> {
        return withContext(Dispatchers.IO) {
            appDatabase.foodDao().getAllFoods() ?: apiService.getFoodList()
        }
    }

    suspend fun getClaims(userId: String): List<Claim> {
        return withContext(Dispatchers.IO) {
            appDatabase.claimDao().getClaimsByUserId(userId) ?: apiService.getClaims(userId)
        }
    }

    suspend fun addClaim(claim: Claim) {
        withContext(Dispatchers.IO) {
            appDatabase.claimDao().insertClaim(claim)
            apiService.addClaim(claim)
        }
    }
}