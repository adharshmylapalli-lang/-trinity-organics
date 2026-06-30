Dim fso, WshShell, scriptDir, backendPath, command

Set fso = CreateObject("Scripting.FileSystemObject")
scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
backendPath = scriptDir & "\backend"

Set WshShell = CreateObject("WScript.Shell")

' Build the command to launch node in hidden mode via cmd.exe, redirecting outputs
command = "cmd.exe /c node server.js > server.log 2> server-error.log"

' Run the command completely invisibly (0 = hidden, false = return immediately)
WshShell.CurrentDirectory = backendPath
WshShell.Run command, 0, false

