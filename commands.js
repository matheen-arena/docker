/* Docker cheat sheet — the commands.
   Each category has commands: { c: command, t: short title, d: what it does (shown on hover) }.
   Words in <angle brackets> are placeholders to replace. Edit this file to add or change commands. */
window.CHEATSHEET = [
  {
    id: "basics", name: "Basics & info", icon: "info",
    cmds: [
      { c: "docker version", t: "Client and engine versions", d: "Shows the Docker CLI and Docker Engine versions. If the server part is missing, the daemon isn't running or you can't reach it." },
      { c: "docker info", t: "System-wide information", d: "Shows the storage driver, number of containers and images, the logging driver, CPU and memory, and registry settings." },
      { c: "docker system df", t: "Disk space used", d: "Shows how much space images, containers, volumes and build cache use, and how much is reclaimable. Add -v for detail." },
      { c: "docker login", t: "Log in to Docker Hub", d: "Saves credentials so you can pull private images and push. Add a registry address to log in elsewhere." },
      { c: "docker login <registry>", t: "Log in to another registry", d: "Logs in to a private registry such as GHCR, JFrog or Nexus." },
      { c: "docker logout <registry>", t: "Log out", d: "Removes the saved credentials for the registry." },
      { c: "docker context ls", t: "List Docker contexts", d: "Contexts point the CLI at different Docker engines (local, remote over SSH, Docker Desktop). The current one has a *." },
      { c: "docker context use <context>", t: "Switch Docker engine", d: "Makes later commands run against another engine, for example a remote host." },
      { c: "docker init", t: "Generate Docker files for a project", d: "Asks a few questions, then creates a Dockerfile, compose.yaml and .dockerignore that follow Docker's best practices for your language." },
      { c: "docker <command> --help", t: "Help for any command", d: "Lists every flag a command accepts." }
    ]
  },
  {
    id: "images", name: "Images", icon: "layers",
    cmds: [
      { c: "docker images", t: "List images", d: "Shows local images with repository, tag, image ID, age and size. Same as `docker image ls`." },
      { c: "docker pull <image>:<tag>", t: "Download an image", d: "Pulls an image from a registry. Without a tag it pulls `latest`." },
      { c: "docker pull --platform linux/amd64 <image>", t: "Pull a specific platform", d: "Pulls the image for another CPU architecture, for example amd64 on an Apple Silicon Mac." },
      { c: "docker tag <image> <registry>/<repo>:<tag>", t: "Tag an image", d: "Gives an image another name, typically the registry path you're about to push to." },
      { c: "docker push <registry>/<repo>:<tag>", t: "Upload an image", d: "Pushes the tagged image to its registry. You must be logged in." },
      { c: "docker rmi <image>", t: "Remove an image", d: "Deletes a local image. It fails if a container still uses it unless you add -f." },
      { c: "docker image inspect <image>", t: "Image details", d: "Shows the image's layers, environment, entrypoint, exposed ports, labels and architecture as JSON." },
      { c: "docker history <image>", t: "Image layers", d: "Lists each layer with the Dockerfile instruction that created it and its size. Useful for finding what makes an image big." },
      { c: "docker save -o <file>.tar <image>", t: "Export an image to a file", d: "Writes the image and all its layers to a tar file, for example to move it to a machine without registry access." },
      { c: "docker load -i <file>.tar", t: "Import an image from a file", d: "Loads an image saved with docker save." },
      { c: "docker search <term>", t: "Search Docker Hub", d: "Finds public images on Docker Hub." }
    ]
  },
  {
    id: "build", name: "Build", icon: "hammer",
    cmds: [
      { c: "docker build -t <image>:<tag> .", t: "Build an image", d: "Builds from the Dockerfile in the current folder (the build context) and tags the result." },
      { c: "docker build -f <path>/Dockerfile -t <image> .", t: "Use a different Dockerfile", d: "Builds with a Dockerfile that isn't named Dockerfile or isn't in the context root." },
      { c: "docker build --build-arg <NAME>=<value> -t <image> .", t: "Pass build arguments", d: "Sets an ARG declared in the Dockerfile. Don't use build args for secrets; they stay in the image history." },
      { c: "docker build --target <stage> -t <image> .", t: "Build one stage", d: "Stops at a named stage of a multi-stage Dockerfile, for example a test or dev stage." },
      { c: "docker build --no-cache -t <image> .", t: "Build without cache", d: "Rebuilds every layer from scratch." },
      { c: "docker build --secret id=<id>,src=<file> -t <image> .", t: "Use a secret during the build", d: "Makes a file available to `RUN --mount=type=secret,id=<id>` without baking it into the image." },
      { c: "docker build --progress=plain -t <image> .", t: "Full build output", d: "Prints every line of output instead of the collapsed view. Handy when debugging a failing RUN step." },
      { c: "docker buildx ls", t: "List builders", d: "Shows the BuildKit builders and the platforms each can build for." },
      { c: "docker buildx create --name <builder> --use", t: "Create a builder", d: "Creates a new BuildKit builder and makes it current. Needed for some multi-platform builds." },
      { c: "docker buildx build --platform linux/amd64,linux/arm64 -t <registry>/<repo>:<tag> --push .", t: "Multi-architecture build", d: "Builds for several CPU architectures and pushes them as one multi-platform image." },
      { c: "docker builder prune", t: "Clear the build cache", d: "Deletes unused BuildKit cache. Add -a to remove all of it." }
    ]
  },
  {
    id: "run", name: "Run containers", icon: "play",
    cmds: [
      { c: "docker run -d --name <name> -p 8080:80 <image>", t: "Run in the background", d: "Starts a detached container and maps host port 8080 to container port 80." },
      { c: "docker run -it --rm <image> sh", t: "Interactive throwaway container", d: "Opens a shell in a new container and deletes it when you exit." },
      { c: "docker run -e <KEY>=<value> <image>", t: "Set environment variables", d: "Passes an environment variable. Repeat -e for more." },
      { c: "docker run --env-file <file> <image>", t: "Environment from a file", d: "Loads KEY=value lines from a file." },
      { c: "docker run -v <volume>:/data <image>", t: "Mount a named volume", d: "Keeps /data in a Docker-managed volume that outlives the container." },
      { c: "docker run -v \"$(pwd)\":/app <image>", t: "Mount the current folder", d: "Bind-mounts a host folder into the container, so file changes show up live." },
      { c: "docker run --mount type=bind,source=<host-path>,target=<path>,readonly <image>", t: "Read-only bind mount", d: "The explicit --mount syntax. readonly stops the container writing to the host folder." },
      { c: "docker run --restart unless-stopped -d <image>", t: "Restart automatically", d: "Restarts the container if it crashes or the host reboots, unless you stopped it yourself." },
      { c: "docker run --memory 512m --cpus 1.5 <image>", t: "Limit memory and CPU", d: "Caps the container at 512 MB of memory and 1.5 CPUs." },
      { c: "docker run --network <network> <image>", t: "Join a network", d: "Attaches the container to a user-defined network so it can reach others by name." },
      { c: "docker run --rm -it --entrypoint sh <image>", t: "Override the entrypoint", d: "Starts a shell instead of the image's normal entrypoint. Good for poking around an image." },
      { c: "docker run -u <uid>:<gid> <image>", t: "Run as a specific user", d: "Runs the process as that user ID and group ID instead of the image's default user." },
      { c: "docker run --read-only --cap-drop ALL --security-opt no-new-privileges <image>", t: "Locked-down container", d: "Read-only root filesystem, no Linux capabilities, and no privilege escalation. Add back only what the app needs." }
    ]
  },
  {
    id: "manage", name: "Manage containers", icon: "box",
    cmds: [
      { c: "docker ps", t: "Running containers", d: "Lists running containers with ID, image, status, ports and name." },
      { c: "docker ps -a", t: "All containers", d: "Includes stopped and exited containers." },
      { c: "docker ps --filter status=exited", t: "Filter the list", d: "Shows only containers matching a filter, such as status, name or label." },
      { c: "docker start <container>", t: "Start a stopped container", d: "Starts it again with the same settings and data." },
      { c: "docker stop <container>", t: "Stop gracefully", d: "Sends SIGTERM, then SIGKILL after 10 seconds if it hasn't exited. Change the wait with -t." },
      { c: "docker restart <container>", t: "Restart", d: "Stops and starts the container." },
      { c: "docker kill <container>", t: "Stop immediately", d: "Sends SIGKILL right away (or another signal with -s)." },
      { c: "docker rm <container>", t: "Remove a container", d: "Deletes a stopped container. Add -f to stop and remove a running one." },
      { c: "docker rename <old> <new>", t: "Rename a container", d: "Changes the container's name." },
      { c: "docker pause <container>", t: "Freeze a container", d: "Suspends every process in the container. `docker unpause` resumes them." },
      { c: "docker update --restart unless-stopped <container>", t: "Change settings of a running container", d: "Updates the restart policy or resource limits without recreating the container." }
    ]
  },
  {
    id: "debug", name: "Inspect & debug", icon: "bug",
    cmds: [
      { c: "docker logs <container>", t: "Container logs", d: "Prints what the container wrote to stdout and stderr." },
      { c: "docker logs -f --tail 100 <container>", t: "Follow live logs", d: "Shows the last 100 lines, then streams new ones." },
      { c: "docker logs --since 10m -t <container>", t: "Recent logs with timestamps", d: "Logs from the last 10 minutes, each line timestamped." },
      { c: "docker exec -it <container> sh", t: "Shell into a container", d: "Opens a shell in the running container. Use bash if the image has it." },
      { c: "docker exec -u root -it <container> sh", t: "Shell as root", d: "Runs as root even if the container runs as a normal user, for example to install a debugging tool." },
      { c: "docker inspect <container>", t: "Container details", d: "Full JSON: configuration, mounts, networks, IP addresses, state and health." },
      { c: "docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' <container>", t: "Get a container's IP", d: "Uses a Go template to print just the IP address." },
      { c: "docker inspect -f '{{.State.Health.Status}}' <container>", t: "Health check status", d: "Prints healthy, unhealthy or starting for containers with a HEALTHCHECK." },
      { c: "docker stats", t: "Live CPU, memory and I/O", d: "A live table of resource use per container. Add --no-stream for a single snapshot." },
      { c: "docker top <container>", t: "Processes in a container", d: "Lists the processes running inside the container." },
      { c: "docker port <container>", t: "Port mappings", d: "Shows which host ports map to the container's ports." },
      { c: "docker cp <container>:<path> <local-path>", t: "Copy files out", d: "Copies a file or folder from the container to the host. Swap the arguments to copy in." },
      { c: "docker diff <container>", t: "Changed files", d: "Lists files added (A), changed (C) or deleted (D) since the container started." },
      { c: "docker events", t: "Live engine events", d: "Streams events such as container start, stop, die and OOM kills. Add --since to look back." }
    ]
  },
  {
    id: "compose", name: "Docker Compose", icon: "stack",
    intro: "Compose v2 is built into the CLI as `docker compose` (with a space).",
    cmds: [
      { c: "docker compose up -d", t: "Start the stack", d: "Creates and starts every service in compose.yaml in the background." },
      { c: "docker compose up -d --build", t: "Rebuild and start", d: "Rebuilds images that have a build section before starting." },
      { c: "docker compose down", t: "Stop and remove", d: "Stops the services and removes their containers and networks. Volumes are kept." },
      { c: "docker compose down -v", t: "Remove including volumes", d: "Also deletes named volumes, so all stored data is lost." },
      { c: "docker compose ps", t: "Service status", d: "Lists the stack's containers with state and ports." },
      { c: "docker compose logs -f <service>", t: "Follow service logs", d: "Streams logs from one service, or from all of them if you leave the name out." },
      { c: "docker compose exec <service> sh", t: "Shell into a service", d: "Opens a shell in the running service container." },
      { c: "docker compose run --rm <service> <command>", t: "One-off command", d: "Runs a command in a new container for the service, for example a database migration." },
      { c: "docker compose build", t: "Build service images", d: "Builds every service with a build section." },
      { c: "docker compose pull", t: "Pull service images", d: "Downloads the latest versions of the images the stack uses." },
      { c: "docker compose restart <service>", t: "Restart a service", d: "Restarts the service's containers without recreating them." },
      { c: "docker compose up -d --scale <service>=3", t: "Run several copies", d: "Runs 3 containers of the service. It can't have a fixed host port." },
      { c: "docker compose config", t: "Show the final config", d: "Prints the merged, validated configuration with variables filled in. Great for spotting mistakes." },
      { c: "docker compose -f <file> -p <project> up -d", t: "Other file or project name", d: "Uses a different compose file and names the project, so several copies of a stack can run side by side." },
      { c: "docker compose watch", t: "Live-sync code changes", d: "Watches your files and syncs or rebuilds services according to the develop.watch section of compose.yaml." },
      { c: "docker compose ls", t: "List running projects", d: "Shows every Compose project on this engine." }
    ]
  },
  {
    id: "network", name: "Networks", icon: "network",
    cmds: [
      { c: "docker network ls", t: "List networks", d: "Shows networks: the default bridge, host and none, plus any you created." },
      { c: "docker network create <network>", t: "Create a network", d: "Creates a user-defined bridge network. Containers on it can reach each other by container name." },
      { c: "docker network inspect <network>", t: "Network details", d: "Shows the subnet, gateway and every attached container with its IP address." },
      { c: "docker network connect <network> <container>", t: "Attach a container", d: "Adds a running container to another network." },
      { c: "docker network disconnect <network> <container>", t: "Detach a container", d: "Removes a container from a network." },
      { c: "docker run --network host <image>", t: "Use the host's network", d: "The container shares the host network stack, so no port mapping is needed. Linux only." },
      { c: "docker network rm <network>", t: "Remove a network", d: "Deletes a network that no container is using." }
    ]
  },
  {
    id: "volumes", name: "Volumes", icon: "database",
    cmds: [
      { c: "docker volume ls", t: "List volumes", d: "Shows Docker-managed volumes." },
      { c: "docker volume create <volume>", t: "Create a volume", d: "Creates a named volume for persistent data." },
      { c: "docker volume inspect <volume>", t: "Volume details", d: "Shows the driver and the mount point on the host." },
      { c: "docker volume rm <volume>", t: "Remove a volume", d: "Deletes the volume and its data. It must not be in use." },
      { c: "docker run --rm -v <volume>:/data -v \"$(pwd)\":/backup busybox tar czf /backup/<volume>.tgz -C /data .", t: "Back up a volume", d: "Uses a temporary container to archive the volume into the current folder." }
    ]
  },
  {
    id: "registry", name: "Registries & ECR", icon: "cloud",
    cmds: [
      { c: "aws ecr get-login-password --region <region> | docker login --username AWS --password-stdin <account-id>.dkr.ecr.<region>.amazonaws.com", t: "Log in to Amazon ECR", d: "Gets a temporary ECR token with the AWS CLI and pipes it to docker login. The token lasts 12 hours." },
      { c: "docker tag <image> <account-id>.dkr.ecr.<region>.amazonaws.com/<repo>:<tag>", t: "Tag for ECR", d: "ECR image names are the registry address plus the repository name." },
      { c: "docker push <account-id>.dkr.ecr.<region>.amazonaws.com/<repo>:<tag>", t: "Push to ECR", d: "Uploads the image. The ECR repository must already exist." },
      { c: "echo <token> | docker login ghcr.io -u <github-user> --password-stdin", t: "Log in to GitHub Container Registry", d: "Uses a GitHub personal access token with the packages scope." },
      { c: "docker buildx imagetools inspect <image>", t: "Inspect a remote image", d: "Shows the image's manifest and platforms from the registry, without pulling it." },
      { c: "docker manifest inspect <image>", t: "Show an image manifest", d: "Prints the manifest (or manifest list for multi-platform images) from the registry." }
    ]
  },
  {
    id: "security", name: "Security & scanning", icon: "shield",
    cmds: [
      { c: "docker scout quickview <image>", t: "Quick vulnerability summary", d: "Docker Scout's summary of known vulnerabilities in the image and its base image." },
      { c: "docker scout cves <image>", t: "List vulnerabilities", d: "Lists the CVEs found in the image's packages, by severity." },
      { c: "docker scout recommendations <image>", t: "Base image advice", d: "Suggests base image updates that would remove vulnerabilities." },
      { c: "docker image inspect -f '{{.Config.User}}' <image>", t: "Does the image run as root?", d: "Empty output means the image runs as root by default." },
      { c: "docker run --cap-drop ALL --cap-add NET_BIND_SERVICE <image>", t: "Drop Linux capabilities", d: "Removes all capabilities, then adds back only the one needed to bind ports below 1024." }
    ]
  },
  {
    id: "cleanup", name: "Clean up", icon: "trash",
    cmds: [
      { c: "docker container prune", t: "Remove stopped containers", d: "Deletes every stopped container. Asks first; add -f to skip the prompt." },
      { c: "docker image prune", t: "Remove dangling images", d: "Deletes untagged images (shown as <none>)." },
      { c: "docker image prune -a", t: "Remove unused images", d: "Deletes every image not used by a container." },
      { c: "docker image prune -a --filter \"until=24h\"", t: "Remove old unused images", d: "Only removes unused images created more than 24 hours ago." },
      { c: "docker volume prune", t: "Remove unused volumes", d: "Deletes anonymous volumes not used by any container. Add -a to include named volumes." },
      { c: "docker network prune", t: "Remove unused networks", d: "Deletes user-defined networks with no containers." },
      { c: "docker system prune", t: "General clean-up", d: "Removes stopped containers, unused networks, dangling images and build cache." },
      { c: "docker system prune -a --volumes", t: "Deep clean", d: "Also removes all unused images and volumes. Frees the most space; make sure you don't need the data." }
    ]
  },
  {
    id: "dockerfile", name: "Dockerfile instructions", icon: "file",
    intro: "The instructions you write in a Dockerfile, in the order they usually appear.",
    cmds: [
      { c: "FROM <image>:<tag> AS <stage>", t: "Base image", d: "Starts a build stage from a base image. AS names the stage for multi-stage builds." },
      { c: "ARG <NAME>=<default>", t: "Build argument", d: "A variable available only while building. Set it with --build-arg." },
      { c: "WORKDIR /app", t: "Working directory", d: "Sets the folder later instructions (and the container) run in, creating it if needed." },
      { c: "COPY --chown=<user>:<group> <src> <dest>", t: "Copy files", d: "Copies files from the build context into the image, optionally setting the owner." },
      { c: "COPY --from=<stage> <src> <dest>", t: "Copy from another stage", d: "Copies build output from an earlier stage, so the final image stays small." },
      { c: "RUN <command>", t: "Run a command at build time", d: "Runs the command and saves the result as a new layer. Chain related commands with && to keep layers few." },
      { c: "RUN --mount=type=cache,target=/root/.cache <command>", t: "Cache mount", d: "Keeps a package-manager cache between builds without putting it in the image." },
      { c: "ENV <KEY>=<value>", t: "Environment variable", d: "Sets a variable for later instructions and the running container." },
      { c: "EXPOSE 8080", t: "Document a port", d: "Documents the port the app listens on. It doesn't publish it; use -p for that." },
      { c: "USER <user>", t: "Run as a non-root user", d: "Later instructions and the container run as this user." },
      { c: "HEALTHCHECK CMD curl -f http://localhost:8080/health || exit 1", t: "Health check", d: "Docker runs this periodically and marks the container healthy or unhealthy." },
      { c: "ENTRYPOINT [\"<executable>\"]", t: "Main executable", d: "The program that always runs when the container starts." },
      { c: "CMD [\"<arg>\"]", t: "Default command or arguments", d: "Default arguments for ENTRYPOINT, or the default command. Overridden by arguments to docker run." }
    ]
  }
];
