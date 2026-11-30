install:
	npm ci
start:
	npx start-server -s ./dist
startlap:
	NODE_OPTIONS="--require ./os-patch.cjs" npx start-server -s ./dist
build:
	npm run build