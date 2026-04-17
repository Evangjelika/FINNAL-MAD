# ProGuard rules for the ZeroBite mobile application

# Keep the application class
-keep class com.zerobite.MainApplication { *; }

# Keep all model classes
-keep class com.zerobite.domain.model.** { *; }

# Keep all activities
-keep class com.zerobite.ui.** { *; }

# Keep Retrofit API service
-keep interface com.zerobite.data.remote.ApiService { *; }

# Keep Room database classes
-keep class com.zerobite.data.local.** { *; }

# Keep repository classes
-keep class com.zerobite.data.repository.** { *; }

# Keep utility classes
-keep class com.zerobite.util.** { *; }

# Keep all annotations
-keepattributes *Annotation

# Keep the names of the classes and methods for reflection
-keepclassmembers class * {
    @com.squareup.moshi.JsonAdapter <fields>;
}

# Keep Gson model classes
-keep class com.zerobite.domain.model.** { *; }

# Keep Parcelable classes
-keepclassmembers class * implements android.os.Parcelable {
    public static final android.os.Parcelable$Creator *;
}