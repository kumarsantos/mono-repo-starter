# Mono-repo setup using pnpm

### pnpm init

### delete main entry point into package json

### mkdir apps libs (you make nth number of folder)

### create pnpm-workspace.yaml

````
packages:
   - 'apps/*'
   - 'libs/*'```

   <!-- You can add all the sharable folder here -->
````

### initialize git and add ignore content

### Create diffrent projects into apps

### Note:

## npm dlx husky-init && pnpm install - command to install husky

- pnpm dlx =>equivalent of npx
- git addcom 'Add to stage and commit =>equivalent to
- git add . then git commit -m 'Message'
