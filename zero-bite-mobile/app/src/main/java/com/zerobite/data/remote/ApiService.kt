import retrofit2.Call
import retrofit2.http.Body
import retrofit2.http.GET
import retrofit2.http.POST
import retrofit2.http.Path

interface ApiService {

    @GET("users/{id}")
    fun getUser(@Path("id") userId: String): Call<User>

    @POST("claims")
    fun createClaim(@Body claim: Claim): Call<Claim>

    @GET("foods")
    fun getFoods(): Call<List<Food>>

    @GET("eligibility/{userId}")
    fun getEligibility(@Path("userId") userId: String): Call<EligibilityResponse>
}