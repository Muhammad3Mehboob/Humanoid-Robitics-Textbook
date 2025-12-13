---
title: Introduction to ROS 2
description: Understanding the fundamentals of Robot Operating System 2 for robotics development
---

# Introduction to ROS 2

## Learning Objectives

By the end of this chapter, students will be able to:
- Explain the architecture and key concepts of ROS 2
- Identify the differences between ROS 1 and ROS 2
- Describe the main components of the ROS 2 ecosystem
- Understand the role of ROS 2 in Physical AI systems

## Theory

Robot Operating System 2 (ROS 2) is a flexible framework for writing robot software. It is a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a wide variety of robot platforms.

### ROS 2 Architecture

ROS 2 uses a distributed architecture based on the Data Distribution Service (DDS) standard, which provides a middleware layer for communication between different components of a robotic system. This architecture enables:

- **Node-based design**: Individual components of a robot system are implemented as nodes that communicate with each other
- **Message passing**: Nodes communicate by publishing and subscribing to messages
- **Service calls**: Nodes can request specific services from other nodes
- **Action interfaces**: Long-running tasks with feedback and goal management

### Key Differences from ROS 1

ROS 2 addresses several limitations of ROS 1:

- **Real-time support**: Better support for real-time systems
- **Multi-robot systems**: Improved support for multiple robots
- **Security**: Built-in security features
- **Quality of Service (QoS)**: Configurable communication policies
- **Official Windows and macOS support**: Broader platform compatibility

### Core Concepts

#### Nodes
A node is an executable that uses ROS 2 to communicate with other nodes. Nodes are organized in a graph structure and perform computation.

#### Topics
Topics are named buses over which nodes exchange messages. Publishers send messages to topics, and subscribers receive messages from topics.

#### Services
Services provide a request/response communication pattern where one node sends a request and another node sends back a response.

#### Actions
Actions are used for long-running tasks that require feedback and the ability to cancel the task before completion.

## Examples

### Example 1: Simple Publisher Node

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalPublisher(Node):
    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello World: %d' % self.i
        self.publisher_.publish(msg)
        self.get_logger().info('Publishing: "%s"' % msg.data)
        self.i += 1

def main(args=None):
    rclpy.init(args=args)
    minimal_publisher = MinimalPublisher()
    rclpy.spin(minimal_publisher)
    minimal_publisher.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Example 2: Simple Subscriber Node

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalSubscriber(Node):
    def __init__(self):
        super().__init__('minimal_subscriber')
        self.subscription = self.create_subscription(
            String,
            'topic',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info('I heard: "%s"' % msg.data)

def main(args=None):
    rclpy.init(args=args)
    minimal_subscriber = MinimalSubscriber()
    rclpy.spin(minimal_subscriber)
    minimal_subscriber.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Code Samples

### Creating a Custom Message

To create a custom message in ROS 2:

1. Create a `msg` directory in your package
2. Define your message in a `.msg` file:

```
# CustomRobot.msg
string robot_name
int32 robot_id
float64[] joint_positions
bool is_active
```

3. Update your `package.xml` with the message generation dependency:

```xml
<build_depend>rosidl_default_generators</build_depend>
<exec_depend>rosidl_default_runtime</exec_depend>
<member_of_group>rosidl_interface_packages</member_of_group>
```

4. Update your `CMakeLists.txt` to include the message generation:

```cmake
find_package(rosidl_default_generators REQUIRED)

rosidl_generate_interfaces(${PROJECT_NAME}
  "msg/CustomRobot.msg"
)
```

### Quality of Service (QoS) Settings

```python
from rclpy.qos import QoSProfile, QoSReliabilityPolicy, QoSHistoryPolicy

# Create a QoS profile for reliable communication
qos_profile = QoSProfile(
    depth=10,
    reliability=QoSReliabilityPolicy.RELIABLE,
    history=QoSHistoryPolicy.KEEP_LAST
)

# Use the QoS profile when creating a publisher
publisher = node.create_publisher(String, 'topic', qos_profile)
```

## Hands-on Lab

### Lab Exercise: ROS 2 Publisher-Subscriber System

In this lab, you will create a simple ROS 2 publisher-subscriber system to understand the basic communication patterns.

#### Setup Requirements
- Computer with ROS 2 installed (Humble Hawksbill or later)
- Basic knowledge of Linux command line
- Python 3.8 or later

#### Steps
1. Create a new ROS 2 package:
   ```bash
   mkdir -p ~/ros2_ws/src
   cd ~/ros2_ws/src
   ros2 pkg create --build-type ament_python my_robot_pkg
   ```

2. Navigate to the package directory and create the publisher script:
   ```bash
   cd my_robot_pkg/my_robot_pkg
   # Create publisher.py with the example code above
   ```

3. Create the subscriber script:
   ```bash
   # Create subscriber.py with the example code above
   ```

4. Make the scripts executable:
   ```bash
   chmod +x publisher.py subscriber.py
   ```

5. Build and source your workspace:
   ```bash
   cd ~/ros2_ws
   colcon build
   source install/setup.bash
   ```

6. Run the publisher and subscriber in separate terminals:
   ```bash
   ros2 run my_robot_pkg publisher
   ros2 run my_robot_pkg subscriber
   ```

7. Use ROS 2 tools to examine the system:
   ```bash
   ros2 node list
   ros2 topic list
   ros2 topic echo /topic
   ```

#### Expected Outcome

Students should have a working ROS 2 publisher-subscriber system that demonstrates basic message passing between nodes. They should understand how to create, build, and run ROS 2 nodes and use basic command-line tools to inspect the system.

## Assignments

### Assignment 1: ROS 2 Architecture Analysis

Research and analyze the DDS middleware used in ROS 2. Write a report that includes:
- The role of DDS in ROS 2 architecture
- How DDS enables multi-robot systems
- Comparison of different DDS implementations (Fast DDS, Cyclone DDS, RTI Connext)
- Advantages and limitations of the DDS-based approach

### Assignment 2: ROS 2 Package Design

Design a ROS 2 package for a simple mobile robot with the following capabilities:
- Differential drive base control
- Laser scanner for obstacle detection
- Camera for visual perception
- IMU for orientation
- Design appropriate message types and services
- Create a launch file to start all nodes
- Document the node graph and communication patterns

## Quiz

### Multiple Choice Questions

1. What does DDS stand for in the context of ROS 2?
   - A) Distributed Data System
   - B) Data Distribution Service
   - C) Dynamic Data Structure
   - D) Distributed Development System

2. Which of the following is NOT a key difference between ROS 1 and ROS 2?
   - A) Real-time support
   - B) Quality of Service (QoS) settings
   - C) Centralized master node
   - D) Built-in security features

3. What is the primary purpose of a ROS 2 node?
   - A) To store robot data
   - B) To serve as an executable that communicates with other nodes
   - C) To provide power to the robot
   - D) To connect to the internet

4. Which communication pattern is used for long-running tasks with feedback?
   - A) Topics
   - B) Services
   - C) Actions
   - D) Parameters

5. What is the default build system for ROS 2 packages?
   - A) catkin
   - B) colcon
   - C) cmake
   - D) make

## Glossary

- **ROS 2**: Robot Operating System 2, a flexible framework for writing robot software with improved architecture over ROS 1.
- **Node**: An executable that uses ROS 2 to communicate with other nodes in the system.
- **Topic**: A named bus over which nodes exchange messages using publish-subscribe communication.
- **DDS**: Data Distribution Service, the middleware standard that ROS 2 uses for communication between nodes.
- **QoS**: Quality of Service, configurable policies that define how messages are delivered in terms of reliability, durability, etc.
- **Action**: A communication pattern for long-running tasks that provides feedback and goal management.

## References

1. Macenski, S., et al. (2022). ROS 2 Design. Retrieved from https://design.ros2.org/
2. Quigley, M., et al. (2009). ROS: an open-source Robot Operating System. ICRA Workshop on Open Source Software, 3(2), 5.
3. Faconti, G., et al. (2018). Open Robotics Quality Assurance. Journal of Open Research Software, 6(1), 3.
4. DDS (Data Distribution Service) for Real-Time Systems. (2015). Object Management Group.
5. MXAvila. (2021). ROS 2 Essentials. Packt Publishing.