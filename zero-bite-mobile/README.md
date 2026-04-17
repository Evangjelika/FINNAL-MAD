# ZeroBite Mobile Application

Welcome to the ZeroBite mobile application project! This application is designed to help users access food resources and manage their claims efficiently. Below is an overview of the project structure, features, and setup instructions.

## Project Structure

```
zero-bite-mobile
├── app
│   ├── src
│   │   ├── main
│   │   │   ├── java
│   │   │   │   └── com
│   │   │   │       └── zerobite
│   │   │   │           ├── data
│   │   │   │           │   ├── local
│   │   │   │           │   │   └── AppDatabase.kt
│   │   │   │           │   ├── remote
│   │   │   │           │   │   └── ApiService.kt
│   │   │   │           │   └── repository
│   │   │   │           │       └── MainRepository.kt
│   │   │   │           ├── domain
│   │   │   │           │   ├── model
│   │   │   │           │   │   ├── Claim.kt
│   │   │   │           │   │   ├── Food.kt
│   │   │   │           │   │   └── User.kt
│   │   │   │           │   └── usecase
│   │   │   │           │       └── GetEligibilityUseCase.kt
│   │   │   │           ├── ui
│   │   │   │           │   ├── admin
│   │   │   │           │   │   └── AdminActivity.kt
│   │   │   │           │   ├── auth
│   │   │   │           │   │   └── LoginActivity.kt
│   │   │   │           │   ├── claims
│   │   │   │           │   │   └── ClaimsActivity.kt
│   │   │   │           │   ├── home
│   │   │   │           │   │   └── HomeActivity.kt
│   │   │   │           │   └── profile
│   │   │   │           │       └── ProfileActivity.kt
│   │   │   │           ├── util
│   │   │   │           │   └── AccessibilityUtils.kt
│   │   │   │           └── MainApplication.kt
│   │   │   ├── res
│   │   │   │   ├── layout
│   │   │   │   │   ├── activity_admin.xml
│   │   │   │   │   ├── activity_claims.xml
│   │   │   │   │   ├── activity_home.xml
│   │   │   │   │   ├── activity_login.xml
│   │   │   │   │   └── activity_profile.xml
│   │   │   │   ├── navigation
│   │   │   │   │   └── nav_graph.xml
│   │   │   │   ├── values
│   │   │   │   │   ├── colors.xml
│   │   │   │   │   ├── strings.xml
│   │   │   │   │   ├── themes.xml
│   │   │   │   │   └── dimens.xml
│   │   │   │   └── xml
│   │   │   │       └── accessibility_config.xml
│   │   │   └── AndroidManifest.xml
│   │   └── test
│   │       └── java
│   │           └── com
│   │               └── zerobite
│   │                   └── MainRepositoryTest.kt
│   ├── build.gradle.kts
│   └── proguard-rules.pro
├── gradle
│   └── libs.versions.toml
├── build.gradle.kts
├── settings.gradle.kts
├── gradle.properties
└── README.md
```

## Features

- **User Authentication**: Users can log in to access their profiles and claims.
- **Admin Interface**: Admins can manage users and claims through a dedicated interface.
- **Claims Management**: Users can view and manage their food claims.
- **Food Resources**: Access information about available food resources in the area.
- **Accessibility Features**: The app includes features to enhance accessibility for all users.

## Setup Instructions

1. **Clone the Repository**: 
   ```
   git clone <repository-url>
   cd zero-bite-mobile
   ```

2. **Open in Android Studio**: Open the project in Android Studio.

3. **Sync Gradle**: Allow Gradle to sync the project dependencies.

4. **Run the Application**: Connect an Android device or start an emulator, then run the application.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.