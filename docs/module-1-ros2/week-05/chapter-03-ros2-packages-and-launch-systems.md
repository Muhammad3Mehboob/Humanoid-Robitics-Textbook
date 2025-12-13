---
title: ROS 2 Packages and Launch Systems
description: Understanding ROS 2 packages, build systems, and launch files for robot system management
---

# ROS 2 Packages and Launch Systems

## Learning Objectives

By the end of this chapter, students will be able to:
- Create and structure ROS 2 packages using proper conventions
- Understand the ROS 2 build system and its components
- Design and implement launch files for complex robot systems
- Configure and manage robot parameters effectively
- Use ROS 2 tools for package management and system inspection

## Theory

ROS 2 packages are the fundamental building blocks for organizing robot software. They contain nodes, libraries, configuration files, and other resources needed to implement specific functionality. The package system provides a standardized way to distribute, install, and manage robot software.

### Package Structure

A standard ROS 2 package includes:

- `package.xml`: Package manifest with metadata, dependencies, and build information
- `CMakeLists.txt` or `setup.py`: Build configuration files
- `src/`: Source code files
- `include/`: Header files (for C++)
- `launch/`: Launch files for starting multiple nodes
- `config/`: Configuration files for parameters and settings
- `test/`: Unit and integration tests
- `msg/`, `srv/`, `action/`: Custom message, service, and action definitions
- `scripts/`: Executable scripts

### Build Systems

ROS 2 supports multiple build systems:

#### Ament CMake
- For C++ packages
- Uses CMake as the underlying build system
- Provides ROS-specific extensions and utilities

#### Ament Python
- For Python packages
- Uses setuptools for building and installation
- Integrates with Python packaging standards

#### Colcon
- The build tool for ROS 2 workspaces
- Can build packages using different build systems in the same workspace
- Supports parallel builds for faster compilation

### Launch System

The ROS 2 launch system provides a way to start multiple nodes with specific configurations simultaneously. It supports:

- Starting multiple nodes with different configurations
- Parameter loading from YAML files
- Conditional node startup
- Remapping of topics and services
- Lifecycle management for nodes

### Parameter Management

ROS 2 provides flexible parameter management:

- Node parameters can be set at startup
- Parameters can be changed dynamically during runtime
- Parameter files can be loaded from YAML files
- Parameters can be shared between nodes

## Examples

### Example 1: Package.xml for a Robot Package

```xml
<?xml version="1.0"?>
<?xml-model href="http://download.ros.org/schema/package_format3.xsd" schematypens="http://www.w3.org/2001/XMLSchema"?>
<package format="3">
  <name>my_robot_bringup</name>
  <version>0.0.1</version>
  <description>Package to bring up my robot system</description>
  <maintainer email="user@todo.todo">user</maintainer>
  <license>Apache License 2.0</license>

  <exec_depend>rclpy</exec_depend>
  <exec_depend>std_msgs</exec_depend>
  <exec_depend>sensor_msgs</exec_depend>
  <exec_depend>geometry_msgs</exec_depend>
  <exec_depend>nav_msgs</exec_depend>

  <test_depend>ament_copyright</test_depend>
  <test_depend>ament_flake8</test_depend>
  <test_depend>ament_pep257</test_depend>
  <test_depend>python3-pytest</test_depend>

  <export>
    <build_type>ament_python</build_type>
  </export>
</package>
```

### Example 2: Setup.py for Python Package

```python
from setuptools import setup
import os
from glob import glob

package_name = 'my_robot_bringup'

setup(
    name=package_name,
    version='0.0.1',
    packages=[package_name],
    data_files=[
        ('share/ament_index/resource_index/packages',
            ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
        # Include all launch files
        (os.path.join('share', package_name, 'launch'), glob('launch/*.py')),
        # Include all config files
        (os.path.join('share', package_name, 'config'), glob('config/*.yaml')),
    ],
    install_requires=['setuptools'],
    zip_safe=True,
    maintainer='user',
    maintainer_email='user@todo.todo',
    description='Package to bring up my robot system',
    license='Apache License 2.0',
    tests_require=['pytest'],
    entry_points={
        'console_scripts': [
            'robot_controller = my_robot_bringup.robot_controller:main',
            'sensor_processor = my_robot_bringup.sensor_processor:main',
        ],
    },
)
```

## Code Samples

### Launch File Example

```python
from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument
from launch.substitutions import LaunchConfiguration
from launch_ros.actions import Node
from ament_index_python.packages import get_package_share_directory
import os

def generate_launch_description():
    # Declare launch arguments
    use_sim_time = LaunchConfiguration('use_sim_time')

    # Get package share directory
    pkg_share = get_package_share_directory('my_robot_bringup')

    # Declare launch arguments
    use_sim_time_arg = DeclareLaunchArgument(
        'use_sim_time',
        default_value='false',
        description='Use simulation clock if true'
    )

    # Robot controller node
    robot_controller = Node(
        package='my_robot_bringup',
        executable='robot_controller',
        name='robot_controller',
        parameters=[
            {'use_sim_time': use_sim_time},
            os.path.join(pkg_share, 'config', 'robot_config.yaml')
        ],
        remappings=[
            ('/cmd_vel', '/my_robot/cmd_vel'),
            ('/odom', '/my_robot/odom')
        ],
        output='screen'
    )

    # Sensor processor node
    sensor_processor = Node(
        package='my_robot_bringup',
        executable='sensor_processor',
        name='sensor_processor',
        parameters=[{'use_sim_time': use_sim_time}],
        output='screen'
    )

    # Return launch description
    return LaunchDescription([
        use_sim_time_arg,
        robot_controller,
        sensor_processor
    ])
```

### Parameter Configuration File (YAML)

```yaml
/**:
  ros__parameters:
    use_sim_time: false

robot_controller:
  ros__parameters:
    max_linear_velocity: 1.0
    max_angular_velocity: 1.5
    acceleration_limit: 0.5
    deceleration_limit: 1.0
    control_frequency: 50.0

    # PID controller gains
    linear_pid:
      kp: 1.0
      ki: 0.1
      kd: 0.05

    angular_pid:
      kp: 2.0
      ki: 0.2
      kd: 0.1

sensor_processor:
  ros__parameters:
    laser_scan_topic: "/laser_scan"
    camera_topic: "/camera/image_raw"
    point_cloud_topic: "/point_cloud"

    # Processing parameters
    scan_range_min: 0.1
    scan_range_max: 30.0
    processing_rate: 10.0

    # Sensor fusion settings
    enable_sensor_fusion: true
    fusion_method: "ekf"  # options: "ekf", "ukf", "particle_filter"
```

### Creating a Parameter Client Node

```python
import rclpy
from rclpy.node import Node
from rclpy.parameter import Parameter
from rclpy.qos import qos_profile_system_default

class ParameterClient(Node):
    def __init__(self):
        super().__init__('parameter_client')

        # Declare parameters with defaults
        self.declare_parameter('robot_name', 'my_robot')
        self.declare_parameter('max_velocity', 1.0)
        self.declare_parameter('safety_enabled', True)

        # Get parameter values
        self.robot_name = self.get_parameter('robot_name').value
        self.max_velocity = self.get_parameter('max_velocity').value
        self.safety_enabled = self.get_parameter('safety_enabled').value

        # Set up parameter callback for dynamic changes
        self.add_on_set_parameters_callback(self.parameter_callback)

        self.get_logger().info(f'Robot name: {self.robot_name}')
        self.get_logger().info(f'Max velocity: {self.max_velocity}')
        self.get_logger().info(f'Safety enabled: {self.safety_enabled}')

    def parameter_callback(self, params):
        for param in params:
            if param.name == 'max_velocity' and param.type_ == Parameter.Type.DOUBLE:
                self.max_velocity = param.value
                self.get_logger().info(f'Updated max velocity to: {self.max_velocity}')
            elif param.name == 'safety_enabled' and param.type_ == Parameter.Type.BOOL:
                self.safety_enabled = param.value
                status = "enabled" if self.safety_enabled else "disabled"
                self.get_logger().info(f'Safety system {status}')

        return SetParametersResult(successful=True)

def main(args=None):
    rclpy.init(args=args)
    node = ParameterClient()
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Hands-on Lab

### Lab Exercise: Creating a Complete Robot Package

In this lab, you will create a complete ROS 2 package for a simple robot system with multiple nodes, launch files, and configuration.

#### Setup Requirements
- Computer with ROS 2 installed
- Basic knowledge of Python and ROS 2 concepts

#### Steps
1. Create a new workspace and package:
   ```bash
   mkdir -p ~/robot_ws/src
   cd ~/robot_ws/src
   ros2 pkg create --build-type ament_python robot_system
   ```

2. Create the package structure:
   ```bash
   cd robot_system
   mkdir launch config
   ```

3. Implement the following nodes in the package:
   - Robot controller node (controls robot movement)
   - Sensor processor node (processes sensor data)
   - Navigation node (handles path planning)

4. Create configuration files for different robot types in the `config` directory

5. Create launch files to start the complete system with different configurations

6. Create a setup.py file with proper entry points

7. Build and test the package:
   ```bash
   cd ~/robot_ws
   colcon build
   source install/setup.bash
   ros2 launch robot_system complete_system.launch.py
   ```

8. Test parameter changes during runtime:
   ```bash
   ros2 param set /robot_controller max_velocity 2.0
   ros2 param list
   ros2 param get /robot_controller max_velocity
   ```

#### Expected Outcome

Students should have a complete ROS 2 package with multiple nodes, proper configuration, launch files, and parameter management. They should understand how to structure robot software for maintainability and reusability.

## Assignments

### Assignment 1: Package Design for a Multi-Robot System

Design a ROS 2 package structure for a multi-robot system with the following requirements:
- 3 different robot types (ground, aerial, aquatic)
- Shared perception and mapping capabilities
- Centralized task allocation
- Individual robot control systems
- Design the package structure, including:
  - Individual robot packages
  - Shared functionality packages
  - Launch files for different system configurations
  - Parameter files for different robot types
- Document your design decisions and explain how the packages interact

### Assignment 2: Advanced Launch System

Create an advanced launch system that can:
- Start different robot configurations based on command-line arguments
- Handle robot failures and restart nodes automatically
- Load parameters from multiple sources (YAML files, command line, external services)
- Implement conditional node startup based on system conditions
- Provide a command-line interface for selecting different launch configurations
- Document the launch system architecture and usage

## Quiz

### Multiple Choice Questions

1. What does the package.xml file contain in a ROS 2 package?
   - A) Source code
   - B) Package metadata and dependencies
   - C) Launch configurations
   - D) Parameter values

2. Which build tool is used for ROS 2 workspaces?
   - A) catkin_make
   - B) colcon
   - C) cmake
   - D) make

3. What is the purpose of the 'ament_python' build type?
   - A) For C++ packages
   - B) For Python packages
   - C) For mixed-language packages
   - D) For system packages

4. Which command is used to build a ROS 2 workspace?
   - A) catkin_make
   - B) rosdep install
   - C) colcon build
   - D) rosrun

5. What is the default location for launch files in a ROS 2 package?
   - A) src/launch
   - B) launch/
   - C) config/launch
   - D) scripts/launch

## Glossary

- **ROS 2 Package**: A standardized way to organize robot software containing nodes, libraries, and resources.
- **Ament**: The build system and package management system for ROS 2.
- **Colcon**: The build tool for ROS 2 workspaces that can handle multiple build systems.
- **Launch File**: A file that defines how to start multiple ROS 2 nodes with specific configurations.
- **Parameter Server**: A component that manages configuration parameters for ROS 2 nodes.
- **Package.xml**: The manifest file that describes a ROS 2 package and its dependencies.

## References

1. MXAvila. (2021). ROS 2 Essentials. Packt Publishing.
2. ROS 2 Documentation. (2023). Creating a Package. https://docs.ros.org/en/rolling/Tutorials/Creating-Your-First-ROS2-Package.html
3. ROS 2 Documentation. (2023). Launch System. https://docs.ros.org/en/rolling/Tutorials/Intermediate/Launch/Launch-Main.html
4. Faconti, G., et al. (2018). Open Robotics Quality Assurance. Journal of Open Research Software, 6(1), 3.
5. Colcon Documentation. (2023). https://colcon.readthedocs.io/