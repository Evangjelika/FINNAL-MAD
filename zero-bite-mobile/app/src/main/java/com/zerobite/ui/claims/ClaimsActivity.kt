import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.zerobite.R
import com.zerobite.data.repository.MainRepository
import com.zerobite.domain.model.Claim
import com.zerobite.ui.claims.adapter.ClaimsAdapter

class ClaimsActivity : AppCompatActivity() {

    private lateinit var claimsRecyclerView: RecyclerView
    private lateinit var claimsAdapter: ClaimsAdapter
    private lateinit var mainRepository: MainRepository
    private var claimsList: List<Claim> = listOf()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_claims)

        mainRepository = MainRepository() // Initialize your repository here
        claimsRecyclerView = findViewById(R.id.recycler_view_claims)
        claimsAdapter = ClaimsAdapter(claimsList)

        claimsRecyclerView.layoutManager = LinearLayoutManager(this)
        claimsRecyclerView.adapter = claimsAdapter

        loadClaims()
    }

    private fun loadClaims() {
        // Fetch claims from the repository and update the adapter
        claimsList = mainRepository.getClaims() // Replace with actual data fetching logic
        claimsAdapter.updateClaims(claimsList)
    }
}