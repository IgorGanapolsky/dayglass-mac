cask "dayglass" do
  version "2.4.6"
  sha256 "8ccd58f83ca184420b0611294e9586f599cbfb807a5f09170a78518acd60d133"

  url "https://github.com/IgorGanapolsky/dayglass-mac/releases/download/v#{version}/Dayglass.dmg"
  name "Dayglass"
  desc "On-device meeting memory with no meeting bot"
  homepage "https://www.dayglass.io/"

  disable! date: "2026-12-28", because: "is paused until version 2.4.7 is out"

  depends_on arch: :arm64
  depends_on macos: :sonoma

  app "Dayglass.app"

  uninstall launchctl: "com.iganapolsky.dayglass-server",
            quit:      "com.iganapolsky.dayglass"

  zap trash: [
    "~/.dayglass",
    "~/Library/Application Support/Dayglass",
    "~/Library/LaunchAgents/com.iganapolsky.dayglass-server.plist",
    "~/Library/Preferences/com.iganapolsky.dayglass.plist",
  ]
end
