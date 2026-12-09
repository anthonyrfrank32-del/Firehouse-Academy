-- Firehouse Academy pairing UI. Install as a LocalScript in StarterPlayerScripts.
-- This script never receives the game connection secret.
local Players = game:GetService("Players")
local remote = game:GetService("ReplicatedStorage"):WaitForChild("FirehouseShiftPair", 20)
if not remote then return end
local gui = Instance.new("ScreenGui")
gui.Name = "FirehouseShiftLogger"
gui.ResetOnSpawn = false
gui.Parent = Players.LocalPlayer:WaitForChild("PlayerGui")
local toggle = Instance.new("TextButton")
toggle.Size = UDim2.fromOffset(160, 36)
toggle.Position = UDim2.new(1,-172,0,80)
toggle.Text = "Shift logger"
toggle.BackgroundColor3 = Color3.fromRGB(165,38,41)
toggle.TextColor3 = Color3.new(1,1,1)
toggle.Parent = gui
local panel = Instance.new("Frame")
panel.Size = UDim2.new(0.9,0,0,218)
local limit = Instance.new("UISizeConstraint")
limit.MaxSize = Vector2.new(380,218)
limit.Parent = panel
panel.AnchorPoint = Vector2.new(0.5,0.5)
panel.Position = UDim2.fromScale(0.5,0.5)
panel.BackgroundColor3 = Color3.fromRGB(245,246,248)
panel.Visible = false
panel.Parent = gui
local function label(text, y, height)
    local l = Instance.new("TextLabel")
    l.Size = UDim2.new(1,-24,0,height)
    l.Position = UDim2.fromOffset(12,y)
    l.Text = text
    l.TextWrapped = true
    l.TextSize = 15
    l.BackgroundTransparency = 1
    l.TextColor3 = Color3.fromRGB(37,49,62)
    l.Parent = panel
    return l
end
label("Link your Firehouse Academy attendance account", 8, 44)
local box = Instance.new("TextBox")
box.Size = UDim2.new(1,-24,0,36)
box.Position = UDim2.fromOffset(12,60)
box.PlaceholderText = "Private pairing code (not chat)"
box.Text = ""
box.ClearTextOnFocus = false
box.TextSize = 16
box.Parent = panel
local submit = Instance.new("TextButton")
submit.Size = UDim2.new(1,-24,0,36)
submit.Position = UDim2.fromOffset(12,106)
submit.Text = "Link account"
submit.BackgroundColor3 = Color3.fromRGB(165,38,41)
submit.TextColor3 = Color3.new(1,1,1)
submit.Parent = panel
local status = label("Enable logging on the Academy website first. You can disable it there at any time.", 150, 58)
toggle.Activated:Connect(function() panel.Visible = not panel.Visible end)
local busy = false
submit.Activated:Connect(function()
    if busy then return end
    busy = true
    local code = box.Text:lower():match("^%s*(.-)%s*$")
    box.Text = ""
    status.Text = "Linking..."
    local ok, linked, message = pcall(function() return remote:InvokeServer(code) end)
    status.Text = ok and tostring(message) or "Connection unavailable."
    busy = false
end)
