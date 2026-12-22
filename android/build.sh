#!/usr/bin/env bash
# Build the lightweight WebView APK without Gradle.
# Needs: JDK, Android SDK build-tools + one platform, zip.
set -euo pipefail

ROOT=$(cd "$(dirname "$0")" && pwd)
SDK=${ANDROID_HOME:-$HOME/Android/Sdk}
JAVA_HOME=${JAVA_HOME:-$HOME/.jdks/temurin-20.0.2}
export PATH="$JAVA_HOME/bin:$PATH"
KEYSTORE=${DARFIN_KEYSTORE:-$HOME/.config/darfin-tuntas/keystore.jks}
KEYSTORE_PASS_FILE=${DARFIN_KEYSTORE_PASS_FILE:-$HOME/.config/darfin-tuntas/keystore.pass}
OUT=${1:-$ROOT/DarfinTuntas.apk}

BUILD_TOOLS=$(ls -d "$SDK"/build-tools/* | sort -V | tail -1)
PLATFORM=$(ls -d "$SDK"/platforms/android-* | grep -v preview | sort -V | tail -1)
ANDROID_JAR="$PLATFORM/android.jar"

for tool in aapt2 d8 zipalign apksigner; do
  [ -x "$BUILD_TOOLS/$tool" ] || { echo "missing $BUILD_TOOLS/$tool" >&2; exit 1; }
done
[ -x "$JAVA_HOME/bin/javac" ] || { echo "missing JDK at $JAVA_HOME" >&2; exit 1; }
[ -f "$KEYSTORE" ] || { echo "missing keystore $KEYSTORE" >&2; exit 1; }
[ -f "$KEYSTORE_PASS_FILE" ] || { echo "missing keystore password file $KEYSTORE_PASS_FILE" >&2; exit 1; }

WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
mkdir -p "$WORK/compiled" "$WORK/gen" "$WORK/classes" "$WORK/dex"

"$BUILD_TOOLS/aapt2" compile --dir "$ROOT/res" -o "$WORK/compiled/res.zip"
"$BUILD_TOOLS/aapt2" link \
  -o "$WORK/app.unsigned.apk" \
  -I "$ANDROID_JAR" \
  --manifest "$ROOT/AndroidManifest.xml" \
  --java "$WORK/gen" \
  --min-sdk-version 24 \
  --target-sdk-version 34 \
  "$WORK/compiled/res.zip"

"$JAVA_HOME/bin/javac" --release 8 -Xlint:-options \
  -cp "$ANDROID_JAR" \
  -d "$WORK/classes" \
  $(find "$ROOT/java" "$WORK/gen" -name '*.java')

"$BUILD_TOOLS/d8" --lib "$ANDROID_JAR" --min-api 24 --output "$WORK/dex" $(find "$WORK/classes" -name '*.class')
(cd "$WORK/dex" && zip -q -j "$WORK/app.unsigned.apk" classes.dex)

"$BUILD_TOOLS/zipalign" -f -p 4 "$WORK/app.unsigned.apk" "$WORK/app.aligned.apk"
"$BUILD_TOOLS/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-pass "file:$KEYSTORE_PASS_FILE" \
  --v4-signing-enabled false \
  --out "$OUT" \
  "$WORK/app.aligned.apk"
"$BUILD_TOOLS/apksigner" verify --print-certs "$OUT" | head -3
echo "APK: $OUT"
