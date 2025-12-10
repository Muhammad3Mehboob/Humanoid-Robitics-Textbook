---
sidebar_position: 3
---

# ROS2 Packages and Workspaces

This chapter covers ROS2 packages and workspaces, the organizational structures that enable modular and reusable robot software development.

## Learning Objectives

By the end of this chapter, you will:
- Understand ROS2 packages and their structure
- Learn how to create and manage ROS2 workspaces
- Recognize best practices for package organization
- Appreciate the benefits of modular software development

## ROS2 Packages

Packages are the fundamental unit of code organization in ROS2:

### Package Structure
A typical ROS2 package contains:
- **package.xml**: Package manifest with metadata
- **CMakeLists.txt**: Build instructions for C++
- **setup.py**: Build instructions for Python
- **src/**: Source code files
- **include/**: Header files (for C++)
- **launch/**: Launch files to start multiple nodes
- **config/**: Configuration files
- **test/**: Test files

### Package Manifest (package.xml)
The package.xml file contains:
- Package name and version
- Maintainer information
- License information
- Dependencies
- Exported interfaces

### Package Types
- **Library packages**: Provide reusable code
- **Executable packages**: Contain nodes that can be run
- **Metapackages**: Group related packages
- **Configuration packages**: Contain configuration files only

## ROS2 Workspaces

Workspaces organize multiple packages:

### Workspace Structure
A typical ROS2 workspace contains:
- **src/**: Source code directory
- **build/**: Build artifacts
- **install/**: Installation directory
- **log/**: Log files

### Creating a Workspace
1. Create a workspace directory
2. Create a src subdirectory
3. Add packages to the src directory
4. Source the ROS2 environment
5. Build the workspace using colcon

### Building with Colcon
Colcon is the build tool for ROS2:
- `colcon build`: Build all packages
- `colcon build --packages-select <pkg_name>`: Build specific package
- `colcon build --symlink-install`: Use symbolic links for faster rebuilds

## Best Practices

### Package Design
- Keep packages focused on a single purpose
- Use descriptive and consistent naming
- Include comprehensive documentation
- Write unit tests for critical functionality
- Follow ROS2 coding standards

### Dependency Management
- Declare all dependencies in package.xml
- Use version constraints appropriately
- Minimize dependencies to reduce complexity
- Prefer released packages over development versions

### Workspace Management
- Organize packages by functionality
- Use separate workspaces for different projects
- Regularly clean build artifacts to save space
- Use version control for source code, not build artifacts

## Benefits of Modular Development

### Reusability
- Code can be reused across different robots
- Common functionality doesn't need to be reimplemented
- Community packages can be leveraged

### Maintainability
- Changes to one package don't affect others
- Testing can be done at the package level
- Debugging is more focused

### Collaboration
- Different teams can work on different packages
- Code review is more manageable
- Integration is well-defined