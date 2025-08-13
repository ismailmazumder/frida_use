Java.perform(function () {
    console.log("[*] Bypassing SSL Pinning...");

    try {
        var TrustManagerImpl = Java.use("com.android.org.conscrypt.TrustManagerImpl");
        TrustManagerImpl.verifyChain.implementation = function (chain, authType, session) {
            console.log("[+] TrustManagerImpl.verifyChain bypassed");
            return chain;
        };
    } catch (e) {
        console.log("[-] TrustManagerImpl not found");
    }

    try {
        var OkHttpClient = Java.use("okhttp3.CertificatePinner");
        OkHttpClient.check.overload("java.lang.String", "java.util.List").implementation = function (a, b) {
            console.log("[+] OkHttp CertificatePinner.check bypassed");
            return;
        };
    } catch (e) {
        console.log("[-] OkHttp3 not found");
    }
});



