cask "dayglass" do
  version "2.4.7"
  sha256 "b041559fa73e5fb06015a5c7ef88bacdcd44aead55b5c0da1acd231a931ed970"

  url "https://github.com/IgorGanapolsky/dayglass-mac/releases/download/v#{version}/Dayglass.dmg"
  name "Dayglass"
  desc "On-device meeting memory with no meeting bot"
  homepage "https://www.dayglass.io/"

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
