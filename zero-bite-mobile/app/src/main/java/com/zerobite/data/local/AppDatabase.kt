import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import com.zerobite.data.local.dao.ClaimDao
import com.zerobite.data.local.dao.FoodDao
import com.zerobite.data.local.dao.UserDao
import com.zerobite.domain.model.Claim
import com.zerobite.domain.model.Food
import com.zerobite.domain.model.User
import android.content.Context

@Database(entities = [User::class, Food::class, Claim::class], version = 1, exportSchema = false)
abstract class AppDatabase : RoomDatabase() {
    abstract fun userDao(): UserDao
    abstract fun foodDao(): FoodDao
    abstract fun claimDao(): ClaimDao

    companion object {
        @Volatile
        private var INSTANCE: AppDatabase? = null

        fun getDatabase(context: Context): AppDatabase {
            return INSTANCE ?: synchronized(this) {
                val instance = Room.databaseBuilder(
                    context.applicationContext,
                    AppDatabase::class.java,
                    "zero_bite_database"
                ).build()
                INSTANCE = instance
                instance
            }
        }
    }
}