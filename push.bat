@echo off
set "MSG=%~1"
if "%MSG%"=="" set "MSG=cap nhat"
git add -A
git commit -m "%MSG%"
git pull --rebase
git push
