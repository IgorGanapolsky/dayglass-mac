cask "dayglass" do
  version "2.4.5"
  sha256 "18ae0d1bcad2ff5640ff8ae79f2880a4222d1a2585d075788caa9561ac3593ae"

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
