import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const WINDOWS_JAVA_HOME = 'C:\\Program Files\\Android\\Android Studio\\jbr';
const MACOS_JAVA_HOME = '/Applications/Android Studio.app/Contents/jbr/Contents/Home';

function resolveSdkRoot() {
    if (process.env.ANDROID_HOME && existsSync(process.env.ANDROID_HOME)) {
        return process.env.ANDROID_HOME;
    }

    if (process.env.ANDROID_SDK_ROOT && existsSync(process.env.ANDROID_SDK_ROOT)) {
        return process.env.ANDROID_SDK_ROOT;
    }

    const candidates =
        process.platform === 'win32'
            ? [join(process.env.LOCALAPPDATA || '', 'Android', 'Sdk')]
            : [
                  join(homedir(), 'Library', 'Android', 'sdk'),
                  join(homedir(), 'Android', 'Sdk'),
              ];

    return candidates.find((path) => path && existsSync(path));
}

function resolveJavaHome() {
    const javaBin = process.platform === 'win32' ? 'java.exe' : 'java';

    if (process.env.JAVA_HOME && existsSync(join(process.env.JAVA_HOME, 'bin', javaBin))) {
        return process.env.JAVA_HOME;
    }

    const candidates =
        process.platform === 'win32'
            ? [WINDOWS_JAVA_HOME]
            : [MACOS_JAVA_HOME, '/usr/lib/jvm/default-java'];

    return candidates.find((candidate) => existsSync(join(candidate, 'bin', javaBin)));
}

function prependPath(...segments) {
    const separator = process.platform === 'win32' ? ';' : ':';
    const existing = process.env.PATH || process.env.Path || '';
    const additions = segments.filter(Boolean);

    process.env.PATH = [...additions, existing].join(separator);

    if (process.platform === 'win32') {
        process.env.Path = process.env.PATH;
    }
}

export function configureAndroidEnv({ strict = false } = {}) {
    const sdkRoot = resolveSdkRoot();

    if (!sdkRoot) {
        const message =
            'Android SDK not found. Install Android Studio, run scripts/setup-android-sdk.ps1, or set ANDROID_HOME.';

        if (strict) {
            throw new Error(message);
        }

        console.warn(`[env-android] ${message}`);
        return false;
    }

    process.env.ANDROID_HOME = sdkRoot;
    process.env.ANDROID_SDK_ROOT = sdkRoot;

    const javaHome = resolveJavaHome();

    if (javaHome) {
        process.env.JAVA_HOME = javaHome;
    } else if (strict) {
        throw new Error('Java not found. Install JDK 11+ or Android Studio.');
    }

    prependPath(
        join(sdkRoot, 'platform-tools'),
        join(sdkRoot, 'emulator'),
        join(sdkRoot, 'cmdline-tools', 'latest', 'bin'),
        javaHome ? join(javaHome, 'bin') : undefined,
    );

    console.log(`[env-android] ANDROID_HOME=${process.env.ANDROID_HOME}`);

    if (process.env.JAVA_HOME) {
        console.log(`[env-android] JAVA_HOME=${process.env.JAVA_HOME}`);
    }

    return true;
}
