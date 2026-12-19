import { NextResponse } from "next/server";

const assetlinks = [
  {
    relation: ["delegate_permission/common.handle_all_urls"],
    target: {
      namespace: "android_app",
      package_name: "com.booqlyapp",
      sha256_cert_fingerprints: [
        "05:75:EF:B7:6C:F1:43:51:FE:6F:ED:91:75:DE:5B:14:10:48:9C:F4:01:07:00:36:E1:AC:99:D2:92:D2:C8:E9",
        "8D:81:49:4A:5A:AA:7D:42:69:96:6E:2B:BC:1C:C9:EE:B8:AC:89:BB:BA:23:26:9C:B1:40:0E:5A:8D:E3:52:FB",
      ],
    },
  },
];

export function GET() {
  return NextResponse.json(assetlinks, {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=300",
    },
  });
}
