dev:
	npm run dev
deploy:
	git checkout master
	git pull origin master
	git checkout deployment
	git rebase master
	git push origin deployment
