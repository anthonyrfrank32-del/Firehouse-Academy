-- Firehouse Academy shift logger. Install as a Script in ServerScriptService.
-- Enable HTTP requests; configure FIREHOUSE_SHIFT_KEY in Creator Hub Secrets.
-- Restrict the secret to firehouse-academy-production.up.railway.app.
-- Only opt-in paired department members are recorded by the Academy server.
local DEPARTMENT_ID = "REPLACE_WITH_DEPARTMENT_ID"
local BASE = "https://firehouse-academy-production.up.railway.app"
local HttpService = game:GetService("HttpService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
if DEPARTMENT_ID == "REPLACE_WITH_DEPARTMENT_ID" then warn("Firehouse: configure department ID"); return end
if game.JobId == "" then warn("Firehouse: use a published server for live logging"); return end
local ok, secret = pcall(function() return HttpService:GetSecret("FIREHOUSE_SHIFT_KEY") end)
if not ok then warn("Firehouse: configure the game secret"); return end
local function post(route, payload)
    payload.deptId = DEPARTMENT_ID
    payload.placeId = tostring(game.PlaceId)
    local success, result = pcall(function()
        return HttpService:RequestAsync({
            Url = BASE .. "/api/shift/game/" .. route,
            Method = "POST",
            Headers = {["Content-Type"] = "application/json", ["x-firehouse-key"] = secret},
            Body = HttpService:JSONEncode(payload)
        })
    end)
    if not success or not result.Success then return false, nil end
    local decoded, data = pcall(function() return HttpService:JSONDecode(result.Body) end)
    return decoded, data
end
local remote = Instance.new("RemoteFunction")
remote.Name = "FirehouseShiftPair"
remote.Parent = ReplicatedStorage
local attempts = {}
remote.OnServerInvoke = function(player, code)
    if typeof(code) ~= "string" or #code ~= 24 or not code:match("^[a-f0-9]+$") then
        return false, "Enter your 24-character private pairing code."
    end
    local t = os.clock()
    if attempts[player] and t - attempts[player] < 10 then return false, "Try again in 10 seconds." end
    attempts[player] = t
    if not post("pair", {robloxId = tostring(player.UserId), code = code}) then
        return false, "Pairing failed. Check your code and game connection."
    end
    return true, "Linked. Your opted-in attendance will now be recorded."
end
Players.PlayerRemoving:Connect(function(player) attempts[player] = nil end)
local function heartbeat()
    local rosterOk, roster = post("roster", {})
    if not rosterOk or typeof(roster) ~= "table" or typeof(roster.players) ~= "table" then return false end
    local eligible = {}
    for _, id in ipairs(roster.players) do eligible[tostring(id)] = true end
    local ids = {}
    for _, player in ipairs(Players:GetPlayers()) do
        local id = tostring(player.UserId)
        if eligible[id] then table.insert(ids, id) end
    end
    -- Only consenting, verified Roblox IDs are included in heartbeats.
    return post("heartbeat", {jobId = game.JobId, players = ids})
end
while true do
    local success = heartbeat()
    if not success then warn("Firehouse: heartbeat unavailable; attendance may be incomplete") end
    task.wait(success and 30 or 60)
end
