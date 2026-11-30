install:
	npm ci
start:
	npx start-server -s ./dist
start lap:
	NODE_OPTIONS="--require ./os-patch.cjs" npx start-server -s ./dist
build:
	npm run build