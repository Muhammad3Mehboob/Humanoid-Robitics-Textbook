---
sidebar_position: 1
description: "Overview of Week 3 topics covering ROS 2 fundamentals and robot operating systems"
---

# ROS 2 Fundamentals - Week 3 Overview

## Learning Objectives

By the end of this week, you will be able to:
- Understand the architecture and components of ROS 2
- Install and configure ROS 2 development environment
- Create and run basic ROS 2 packages and nodes
- Implement topics, services, and actions for robot communication
- Use ROS 2 tools for debugging and visualization

## Prerequisites

Before starting this week, you should:
- Have completed weeks 1-2 (Physical AI and Physical Laws)
- Be familiar with basic programming concepts (preferably C++ and Python)
- Have a working development environment (Linux recommended)
- Understand basic concepts of distributed systems

## Theory

Robot Operating System 2 (ROS 2) is the next-generation middleware framework for robotics development. Unlike traditional operating systems, ROS 2 provides a collection of tools, libraries, and conventions that simplify the development of complex robotic applications. It serves as the "nervous system" of modern robots, enabling communication between different software components and hardware interfaces.

### ROS 2 Architecture

ROS 2 is built on a distributed architecture where multiple processes (nodes) communicate with each other through a publish-subscribe model. The key components include:

**Nodes**: Individual processes that perform computation. Nodes are the fundamental building blocks of ROS 2 applications and can be written in multiple languages (C++, Python, etc.).

**Topics**: Named buses over which nodes exchange messages. Topics implement a many-to-many publish-subscribe communication pattern where publishers send messages and subscribers receive them.

**Services**: Request-response communication pattern that allows nodes to send requests and receive responses. Services are synchronous and provide direct communication between nodes.

**Actions**: Asynchronous communication pattern for long-running tasks that may include goal requests, feedback, and result reporting.

**Parameters**: Configuration values that can be set at runtime and shared between nodes.

**Lifecycle Nodes**: Nodes that follow a well-defined lifecycle state machine, allowing for better system management and coordination.

### DDS Implementation

ROS 2 uses Data Distribution Service (DDS) as its underlying communication middleware. DDS provides:

- **Quality of Service (QoS)**: Configurable policies for reliability, durability, liveliness, and other communication characteristics
- **Discovery**: Automatic detection of nodes and their communication interfaces
- **Transport Layer**: Support for various transport protocols (UDP, TCP, shared memory)
- **Security**: Authentication, encryption, and access control mechanisms

### Key Improvements Over ROS 1

ROS 2 addresses several limitations of ROS 1:

- **Real-time support**: Better real-time capabilities for time-critical applications
- **Multi-robot systems**: Improved support for multi-robot coordination and communication
- **Production deployment**: Better tools and practices for deploying ROS applications in production
- **Cross-platform support**: Native support for Linux, Windows, and macOS
- **Security**: Built-in security features for protecting robotic systems
- **Standards compliance**: Adherence to DDS standards for better interoperability

### ROS 2 Ecosystem

The ROS 2 ecosystem includes numerous packages and tools:

**Core Packages**: rclcpp, rclpy, rosidl, rmw
**Development Tools**: rqt, rviz2, ros2cli
**Simulation**: Gazebo integration, ros_gz
**Navigation**: Navigation2 stack
**Manipulation**: MoveIt2 for motion planning
**Perception**: Vision, point cloud processing, SLAM packages

## Diagrams and Architecture

```
[ROS 2 System Architecture]
┌─────────────────────────────────────────────────────────┐
│                    ROS 2 System                         │
├─────────────────────────────────────────────────────────┤
│  ┌─────────┐    ┌─────────┐    ┌─────────┐              │
│  │ Node A  │    │ Node B  │    │ Node C  │              │
│  │ (C++)   │    │ (Py)    │    │ (C++)   │              │
│  └────┬────┘    └────┬────┘    └────┬────┘              │
│       │              │              │                   │
│       │   Topics    │              │                   │
│       └──────►─────────────►────────┘                   │
│                      │                                  │
│                 ┌────▼────┐                             │
│                 │  DDS    │                             │
│                 │  Layer  │                             │
│                 └─────────┘                             │
│                                                         │
│  ┌─────────────────┐  ┌─────────────────┐              │
│  │   Development   │  │   Simulation    │              │
│  │     Tools       │  │     Tools       │              │
│  │  (rqt, rviz2)   │  │  (Gazebo, etc)  │              │
│  └─────────────────┘  └─────────────────┘              │
└─────────────────────────────────────────────────────────┘
```

### Communication Patterns

**Topic Communication:**
```
Publisher Node ── Topic ──► Subscriber Node
     │                        │
     └─ Message ──────────────┘
```

**Service Communication:**
```
Client Node ── Request ──► Service Node
     │                      │
     └──◄── Response ───────┘
```

**Action Communication:**
```
Client Node ── Goal ──► Action Server
     │                   │
     │ ◄── Feedback ─────┤
     │                   │
     └──◄── Result ──────┘
```

## Practical Labs

### Lab Exercise 1: ROS 2 Environment Setup and Basic Publisher/Subscriber

**Objective**: Set up ROS 2 environment and create a simple publisher-subscriber communication.

**Steps**:
1. Install ROS 2 (Humble Hawksbill or later) on your development machine
2. Create a new ROS 2 workspace: `mkdir -p ~/ros2_ws/src && cd ~/ros2_ws`
3. Source the ROS 2 environment: `source /opt/ros/humble/setup.bash`
4. Create a new package: `ros2 pkg create --build-type ament_cmake cpp_pubsub`
5. Implement a publisher node that publishes sensor data (e.g., simulated IMU readings)
6. Implement a subscriber node that receives and processes the data
7. Build the package: `colcon build --packages-select cpp_pubsub`
8. Source the workspace: `source install/setup.bash`
9. Run the publisher and subscriber nodes in separate terminals
10. Verify communication using `ros2 topic echo` and `ros2 topic list`

**Expected Results**: You should see successful message passing between nodes with no errors, demonstrating basic ROS 2 communication.

### Lab Exercise 2: Services and Actions Implementation

**Objective**: Implement service and action communication patterns in ROS 2.

**Steps**:
1. Create a new package for services: `ros2 pkg create --build-type ament_python py_srv_actions`
2. Define a custom service message for robot control (e.g., move_to_position)
3. Implement a service server that simulates robot movement
4. Create a service client that sends movement requests
5. Define a custom action for long-running navigation tasks
6. Implement an action server with feedback and result reporting
7. Create an action client that sends navigation goals
8. Test both service and action communication
9. Compare the differences in usage patterns and appropriate scenarios

**Expected Results**: Both service and action communication should work properly, with services providing immediate responses and actions providing feedback during execution.

## Example Code

```python
# Example: Basic ROS 2 publisher and subscriber
import rclpy
from rclpy.node import Node
from std_msgs.msg import String
from example_interfaces.srv import AddTwoInts

class MinimalPublisher(Node):
    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = f'Hello World: {self.i}'
        self.publisher_.publish(msg)
        self.get_logger().info(f'Publishing: "{msg.data}"')
        self.i += 1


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
        self.get_logger().info(f'I heard: "{msg.data}"')


class ServiceServer(Node):
    def __init__(self):
        super().__init__('add_two_ints_server')
        self.srv = self.create_service(
            AddTwoInts,
            'add_two_ints',
            self.add_two_ints_callback)

    def add_two_ints_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info(f'Returning {response.sum}')
        return response


def main(args=None):
    rclpy.init(args=args)

    # Create nodes
    publisher = MinimalPublisher()
    subscriber = MinimalSubscriber()
    service_server = ServiceServer()

    # Run nodes
    executor = rclpy.executors.MultiThreadedExecutor()
    executor.add_node(publisher)
    executor.add_node(subscriber)
    executor.add_node(service_server)

    try:
        executor.spin()
    except KeyboardInterrupt:
        pass

    # Cleanup
    publisher.destroy_node()
    subscriber.destroy_node()
    service_server.destroy_node()
    rclpy.shutdown()


if __name__ == '__main__':
    main()
```

```cpp
// Example: C++ ROS 2 publisher with parameters
#include <chrono>
#include <functional>
#include <memory>
#include <string>

#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/string.hpp"

using namespace std::chrono_literals;

class MinimalPublisher : public rclcpp::Node
{
public:
    MinimalPublisher()
    : Node("minimal_publisher"), count_(0)
    {
        publisher_ = this->create_publisher<std_msgs::msg::String>("topic", 10);

        // Declare parameters
        this->declare_parameter<std::string>("robot_name", "default_robot");
        this->declare_parameter<double>("publish_rate", 1.0);

        std::string robot_name = this->get_parameter("robot_name").as_string();
        double rate = this->get_parameter("publish_rate").as_double();

        timer_ = this->create_wall_timer(
            std::chrono::milliseconds(static_cast<int>(1000.0 / rate)),
            std::bind(&MinimalPublisher::timer_callback, this));
    }

private:
    void timer_callback()
    {
        auto message = std_msgs::msg::String();
        message.data = "Hello from " +
                      this->get_parameter("robot_name").as_string() +
                      ": " + std::to_string(count_++);
        RCLCPP_INFO(this->get_logger(), "Publishing: '%s'", message.data.c_str());
        publisher_->publish(message);
    }
    rclcpp::TimerBase::SharedPtr timer_;
    rclcpp::Publisher<std_msgs::msg::String>::SharedPtr publisher_;
    size_t count_;
};

int main(int argc, char * argv[])
{
    rclcpp::init(argc, argv);
    rclcpp::spin(std::make_shared<MinimalPublisher>());
    rclcpp::shutdown();
    return 0;
}
```

## Assignments

### Assignment 1: Custom Message Types and Communication

**Difficulty**: Medium

**Description**: Create custom message types and implement a multi-node communication system.

1. Define custom message types for robot sensor data (IMU, LIDAR, camera)
2. Create a publisher node that simulates sensor data generation
3. Implement multiple subscriber nodes that process different sensor modalities
4. Add parameter configuration for sensor properties
5. Use ROS 2 tools to visualize and debug the communication
6. Analyze the performance and timing of message passing

**Deliverables**: ROS 2 package with custom messages, publisher/subscriber nodes, and performance analysis report

### Assignment 2: ROS 2 Navigation System Integration

**Difficulty**: Hard

**Description**: Design and implement a complete navigation system using ROS 2.

1. Create a navigation system with localization, mapping, and path planning
2. Implement multiple nodes for different navigation components
3. Use ROS 2 services and actions for navigation goals and feedback
4. Integrate with simulation environment (Gazebo or similar)
5. Implement safety mechanisms and error handling
6. Test with various navigation scenarios and obstacles

**Deliverables**: Complete ROS 2 navigation system, documentation, and test results

## Summary

ROS 2 provides the essential infrastructure for modern robotics development, serving as the "nervous system" that connects all components of a robotic system. Its distributed architecture, communication patterns, and extensive ecosystem of tools and packages make it the standard for robotics research and development.

Understanding ROS 2 fundamentals is crucial for working with complex robotic systems, as it provides the foundation for sensor integration, control systems, and multi-robot coordination. The Quality of Service (QoS) settings and DDS-based communication ensure reliable operation in diverse environments.

The practical implementation of publishers, subscribers, services, and actions demonstrates the flexibility of ROS 2 for different communication needs. Proper use of parameters and lifecycle management contributes to robust and maintainable robotic applications.

## Quiz Questions

1. What does DDS stand for in the context of ROS 2?
   - a) Distributed Development System
   - b) Data Distribution Service
   - c) Dynamic Discovery System
   - d) Distributed Data Service
   - **Answer**: b) Data Distribution Service

2. Which communication pattern is best suited for long-running tasks with feedback?
   - a) Topics
   - b) Services
   - c) Actions
   - d) Parameters
   - **Answer**: c) Actions

3. What is the primary advantage of ROS 2 over ROS 1 for production systems?
   - a) Better visualization tools
   - b) Real-time support and security features
   - c) More programming language support
   - d) Faster message passing
   - **Answer**: b) Real-time support and security features

## References and Further Reading

- ROS 2 Documentation: https://docs.ros.org/en/humble/
- An Introduction to ROS 2 by Morgan Quigley
- ROS Robot Programming by Kim, Park, and Oh
- Professional Robotics: Applied Theory of Robotics and ROS by Patlekha