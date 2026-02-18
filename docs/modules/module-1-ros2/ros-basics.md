---
sidebar_position: 2
description: "Introduction to ROS 2 basics including nodes, topics, services, and actions"
---

# ROS 2 Basics: Nodes, Topics, Services, and Actions

## Learning Objectives

By the end of this chapter, you will be able to:
- Create and manage ROS 2 nodes in both C++ and Python
- Implement publisher-subscriber communication using topics
- Design and use services for request-response communication
- Implement actions for long-running tasks with feedback
- Use ROS 2 command-line tools for debugging and introspection

## Prerequisites

Before starting this chapter, you should:
- Have ROS 2 installed and configured on your system
- Complete the ROS 2 fundamentals overview (Week 3)
- Be familiar with basic programming in C++ and/or Python
- Understand fundamental concepts of distributed systems

## Theory

ROS 2 (Robot Operating System 2) is a flexible framework for writing robot software. It is a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a wide variety of robot platforms.

### ROS 2 Nodes

A node is a process that performs computation. ROS 2 is designed with a distributed architecture where multiple nodes work together to form a complete robotic system. Nodes are the fundamental building blocks of ROS 2 applications and can be written in multiple programming languages, primarily C++ and Python.

**Node Characteristics:**
- Each node runs in its own process
- Nodes communicate with each other through messages
- Nodes can be written in different programming languages
- Nodes can be distributed across multiple machines
- Nodes can be started and stopped independently

**Node Lifecycle:**
In ROS 2, nodes can follow a lifecycle that includes states like unconfigured, inactive, active, and finalized. This allows for better system management and coordination between different components.

### Topics and Publishers/Subscribers

Topics implement a many-to-many publish-subscribe communication pattern. Publishers send messages to topics, and subscribers receive messages from topics. This decoupled communication pattern allows for flexible system design.

**Topic Communication:**
- Publishers and subscribers are decoupled in time and space
- Multiple publishers can publish to the same topic
- Multiple subscribers can subscribe to the same topic
- Messages are delivered to all subscribers simultaneously
- Quality of Service (QoS) policies control delivery guarantees

### Services

Services provide a request-response communication pattern. A client sends a request to a service server, which processes the request and returns a response. Services are synchronous and provide direct communication between nodes.

**Service Characteristics:**
- Request-response pattern
- Synchronous communication
- One-to-one communication
- Request and response types are defined in service definition files
- Useful for operations that have a clear beginning and end

### Actions

Actions are designed for long-running tasks that may include goal requests, feedback during execution, and result reporting. They combine aspects of both topics and services.

**Action Components:**
- Goal: Request sent to start the action
- Feedback: Status updates during execution
- Result: Final outcome when the action completes

### Quality of Service (QoS)

QoS settings allow fine-tuning of communication behavior to meet specific requirements:

- **Reliability**: Reliable vs. best-effort delivery
- **Durability**: Volatile vs. transient-local durability
- **History**: Keep-all vs. keep-last history policy
- **Liveliness**: How to determine if a publisher/subscriber is alive

## Diagrams and Architecture

```
[ROS 2 Communication Patterns]
┌─────────────────────────────────────────────────────────┐
│                    Publisher-Subscriber                 │
│  ┌─────────────┐              ┌─────────────┐           │
│  │ Publisher   │─────────────►│ Subscriber  │           │
│  │ Node        │   Topic      │ Node        │           │
│  └─────────────┘              └─────────────┘           │
│                                                         │
│  ┌─────────────┐              ┌─────────────┐           │
│  │ Publisher   │─────────────►│ Subscriber  │           │
│  │ Node        │              │ Node        │           │
│  └─────────────┘              └─────────────┘           │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                      Service                            │
│  ┌─────────────┐              ┌─────────────┐           │
│  │ Service     │◄── Request ──┤ Client      │           │
│  │ Server      │              │ Node        │           │
│  │ Node        │─── Response ─┤             │           │
│  └─────────────┘              └─────────────┘           │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                      Action                             │
│  ┌─────────────┐              ┌─────────────┐           │
│  │ Action      │◄── Goal ─────┤ Action      │           │
│  │ Server      │              │ Client      │           │
│  │ Node        │─── Result ──►│ Node        │           │
│  │             │◄─ Feedback ───┤             │           │
│  └─────────────┘              └─────────────┘           │
└─────────────────────────────────────────────────────────┘
```

### Node Architecture

```
[ROS 2 Node Structure]
┌─────────────────────────────────────────────────────────┐
│                    ROS 2 Node                           │
├─────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────┐│
│  │                 Node Class                          ││
│  │                                                     ││
│  │  Publishers  │ Services │ Subscribers │ Actions    ││
│  │     ↓           ↓          ↓           ↓           ││
│  │  Message ──► Execute ──► Process ──► Execute      ││
│  │  Publish    │ Service   │ Message   │ Action      ││
│  │             │ Callback  │ Callback  │ Server      ││
│  └─────────────────────────────────────────────────────┘│
│                                                         │
│  ┌─────────────────┐  ┌─────────────────┐              │
│  │   Parameters    │  │   Timers        │              │
│  │                 │  │                 │              │
│  │  - Configurable │  │  - Periodic     │              │
│  │  - Runtime      │  │  - Callbacks    │              │
│  │  - Shared       │  │  - Events       │              │
│  └─────────────────┘  └─────────────────┘              │
└─────────────────────────────────────────────────────────┘
```

## Practical Labs

### Lab Exercise 1: Creating Your First ROS 2 Node

**Objective**: Create and run a simple ROS 2 node that publishes messages and subscribes to messages.

**Steps**:
1. Create a new ROS 2 package: `ros2 pkg create --build-type ament_python my_first_ros2_pkg`
2. Navigate to the package directory: `cd ~/ros2_ws/src/my_first_ros2_pkg`
3. Create a publisher node in `my_first_ros2_pkg/publisher_member_function.py`:
   - Import necessary ROS 2 modules
   - Create a node class that inherits from rclpy.Node
   - Initialize a publisher for a String message
   - Create a timer to publish messages periodically
   - Add logging to track published messages
4. Create a subscriber node in `my_first_ros2_pkg/subscriber_member_function.py`:
   - Import necessary modules
   - Create a node class with subscription
   - Define a callback function to process received messages
   - Add logging to track received messages
5. Update the setup.py file to make nodes executable
6. Build the package: `colcon build --packages-select my_first_ros2_pkg`
7. Source the workspace: `source install/setup.bash`
8. Run the publisher and subscriber nodes in separate terminals
9. Use `ros2 topic list` and `ros2 topic echo` to verify communication

**Expected Results**: You should see messages being published and received successfully, with logging output showing the communication flow.

### Lab Exercise 2: Services and Actions Implementation

**Objective**: Implement service and action communication in ROS 2.

**Steps**:
1. Create a service definition file: `srv/AddThreeInts.srv`
   - Define request fields (a, b, c as integers)
   - Define response field (sum as integer)
2. Update the package CMakeLists.txt to include service generation
3. Create a service server node that implements the addition service
4. Create a service client node that calls the service
5. Test the service communication with various input values
6. Create an action definition file: `action/Fibonacci.action`
   - Define goal (order as integer)
   - Define feedback (sequence as integer array)
   - Define result (sequence as integer array)
7. Implement an action server that calculates Fibonacci sequence
8. Implement an action client that requests Fibonacci calculations
9. Test both service and action communication
10. Compare the differences in usage patterns and appropriate scenarios

**Expected Results**: Both service and action communication should work properly, with services providing immediate responses and actions providing feedback during execution.

## Example Code

```python
# Example: Complete ROS 2 node with publisher, subscriber, service, and action
import rclpy
from rclpy.node import Node
from std_msgs.msg import String
from example_interfaces.srv import AddTwoInts
from example_interfaces.action import Fibonacci
from rclpy.action import ActionServer, ActionClient
from rclpy.callback_groups import ReentrantCallbackGroup
from rclpy.executors import MultiThreadedExecutor
import time

class CompleteROS2Node(Node):
    def __init__(self):
        super().__init__('complete_ros2_node')

        # Publisher setup
        self.publisher_ = self.create_publisher(String, 'chatter', 10)

        # Subscriber setup
        self.subscription = self.create_subscription(
            String,
            'chatter',
            self.listener_callback,
            10)

        # Service setup
        self.service = self.create_service(
            AddTwoInts,
            'add_two_ints',
            self.add_two_ints_callback)

        # Action server setup
        self._action_server = ActionServer(
            self,
            Fibonacci,
            'fibonacci',
            self.execute_fibonacci)

        # Action client setup
        self._action_client = ActionClient(self, Fibonacci, 'fibonacci')

        # Timer for publishing
        self.timer = self.create_timer(0.5, self.timer_callback)
        self.i = 0

        self.get_logger().info('Complete ROS2 Node initialized')

    def timer_callback(self):
        msg = String()
        msg.data = f'Hello World: {self.i}'
        self.publisher_.publish(msg)
        self.get_logger().info(f'Publishing: "{msg.data}"')
        self.i += 1

    def listener_callback(self, msg):
        self.get_logger().info(f'I heard: "{msg.data}"')

    def add_two_ints_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info(f'Returning {response.sum}')
        return response

    def execute_fibonacci(self, goal_handle):
        self.get_logger().info('Executing Fibonacci action...')

        feedback_msg = Fibonacci.Feedback()
        feedback_msg.sequence = [0, 1]

        for i in range(1, goal_handle.request.order):
            if goal_handle.is_cancel_requested:
                goal_handle.canceled()
                self.get_logger().info('Fibonacci action canceled')
                return Fibonacci.Result()

            feedback_msg.sequence.append(feedback_msg.sequence[i] + feedback_msg.sequence[i-1])
            self.get_logger().info(f'Feedback: {feedback_msg.sequence}')

            goal_handle.publish_feedback(feedback_msg)
            time.sleep(0.1)  # Simulate work

        goal_handle.succeed()
        result = Fibonacci.Result()
        result.sequence = feedback_msg.sequence
        self.get_logger().info(f'Result: {result.sequence}')
        return result

    def send_fibonacci_goal(self, order):
        goal_msg = Fibonacci.Goal()
        goal_msg.order = order

        self._action_client.wait_for_server()
        self.get_logger().info(f'Sending Fibonacci goal with order {order}')

        future = self._action_client.send_goal_async(
            goal_msg,
            feedback_callback=self.feedback_callback)

        future.add_done_callback(self.goal_response_callback)

    def feedback_callback(self, feedback_msg):
        self.get_logger().info(f'Received feedback: {feedback_msg.feedback.sequence}')

    def goal_response_callback(self, future):
        goal_handle = future.result()
        if not goal_handle.accepted:
            self.get_logger().info('Goal rejected')
            return

        self.get_logger().info('Goal accepted')
        result_future = goal_handle.get_result_async()
        result_future.add_done_callback(self.get_result_callback)

    def get_result_callback(self, future):
        result = future.result().result
        self.get_logger().info(f'Result: {result.sequence}')


def main(args=None):
    rclpy.init(args=args)

    node = CompleteROS2Node()

    # Send a test action goal
    node.send_fibonacci_goal(5)

    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
```

```cpp
// Example: C++ ROS 2 node with parameter handling and lifecycle management
#include <chrono>
#include <functional>
#include <memory>
#include <string>

#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/string.hpp"
#include "rclcpp_components/register_node_macro.hpp"
#include "rclcpp_lifecycle/lifecycle_node.hpp"
#include "rclcpp_lifecycle/lifecycle_publisher.hpp"

using namespace std::chrono_literals;

class LifecycleNode : public rclcpp_lifecycle::LifecycleNode
{
public:
    explicit LifecycleNode(const std::string & node_name)
    : rclcpp_lifecycle::LifecycleNode(node_name)
    {
        RCLCPP_INFO(get_logger(), "Lifecycle Test Node created");
    }

protected:
    // Create Lifecycle Publisher
    rclcpp_lifecycle::LifecyclePublisher<std_msgs::msg::String>::SharedPtr pub_;

    // Create Lifecycle Publisher callback
    void on_configure(const rclcpp_lifecycle::State & state)
    {
        (void)state;
        pub_ = this->create_publisher<std_msgs::msg::String>("lifecycle_chatter", 10);
        RCLCPP_INFO(get_logger(), "Lifecycle Test Node on_configure()");
    }

    // Activate Publisher
    void on_activate(const rclcpp_lifecycle::State & state)
    {
        (void)state;
        pub_->on_activate();
        timer_ = create_wall_timer(
            1s, std::bind(&LifecycleNode::timer_callback, this));
        RCLCPP_INFO(get_logger(), "Lifecycle Test Node on_activate()");
    }

    // Deactivate Publisher
    void on_deactivate(const rclcpp_lifecycle::State & state)
    {
        (void)state;
        pub_->on_deactivate();
        timer_.reset();
        RCLCPP_INFO(get_logger(), "Lifecycle Test Node on_deactivate()");
    }

    // Cleanup Publisher
    void on_cleanup(const rclcpp_lifecycle::State & state)
    {
        (void)state;
        pub_.reset();
        RCLCPP_INFO(get_logger(), "Lifecycle Test Node on_cleanup()");
    }

private:
    void timer_callback()
    {
        if (pub_->is_activated()) {
            auto msg = std_msgs::msg::String();
            msg.data = "Lifecycle Hello";
            RCLCPP_INFO(get_logger(), "Lifecycle Test Node Publishing: '%s'", msg.data.c_str());
            pub_->publish(msg);
        }
    }
    rclcpp::TimerBase::SharedPtr timer_;
};

int main(int argc, char * argv[])
{
    rclcpp::init(argc, argv);
    auto node = std::make_shared<LifecycleNode>("lifecycle_node");

    // For this example, we will trigger the transitions manually
    // In practice, these transitions would be triggered by a lifecycle service client
    node->trigger_transition(lifecycle_msgs::msg::Transition::TRANSITION_CONFIGURE);
    node->trigger_transition(lifecycle_msgs::msg::Transition::TRANSITION_ACTIVATE);

    rclcpp::spin(node->get_node_base_interface());

    // Cleanup
    node->trigger_transition(lifecycle_msgs::msg::Transition::TRANSITION_DEACTIVATE);
    node->trigger_transition(lifecycle_msgs::msg::Transition::TRANSITION_CLEANUP);

    rclcpp::shutdown();
    return 0;
}
```

## Assignments

### Assignment 1: Multi-Node Communication System

**Difficulty**: Medium

**Description**: Design and implement a multi-node communication system that demonstrates all ROS 2 communication patterns.

1. Create a sensor node that publishes simulated sensor data (e.g., temperature, humidity)
2. Create a processing node that subscribes to sensor data and performs calculations
3. Create a service node that provides data analysis on request
4. Create an action node that performs complex data processing tasks
5. Implement parameter configuration for all nodes
6. Use ROS 2 tools to monitor and debug the system
7. Analyze the performance and reliability of different communication patterns

**Deliverables**: Complete ROS 2 package with multiple nodes, documentation, and performance analysis

### Assignment 2: Robot Control System with ROS 2

**Difficulty**: Hard

**Description**: Design a complete robot control system using ROS 2 communication patterns.

1. Create a navigation system with multiple nodes for localization, path planning, and control
2. Implement sensor fusion using topic communication
3. Use services for high-level commands and configuration
4. Implement actions for navigation goals with feedback
5. Add safety mechanisms using parameter management
6. Integrate with simulation environment for testing
7. Implement error handling and recovery procedures

**Deliverables**: Complete robot control system, system architecture documentation, and test results

## Summary

ROS 2 provides a comprehensive framework for robot software development with multiple communication patterns to suit different needs. Nodes form the basic computational units, while topics, services, and actions provide flexible ways to exchange information between them.

The publish-subscribe pattern is ideal for continuous data streams like sensor readings, while services provide request-response communication for discrete operations. Actions are designed for long-running tasks that require feedback and cancellation capabilities.

Quality of Service settings allow fine-tuning of communication behavior to meet specific requirements for reliability, durability, and performance. Parameter management enables runtime configuration of robot systems.

Understanding these fundamental concepts is crucial for building robust and maintainable robotic applications that can scale from simple systems to complex multi-robot deployments.

## Quiz Questions

1. What is the main difference between ROS 2 topics and services?
   - a) Topics are faster than services
   - b) Topics are asynchronous many-to-many, services are synchronous one-to-one
   - c) Topics use more memory than services
   - d) Topics are only for C++ while services are for Python
   - **Answer**: b) Topics are asynchronous many-to-many, services are synchronous one-to-one

2. Which ROS 2 communication pattern is best suited for long-running tasks with feedback?
   - a) Topics
   - b) Services
   - c) Actions
   - d) Parameters
   - **Answer**: c) Actions

3. What does QoS stand for in ROS 2?
   - a) Quality of Service
   - b) Quick Operating System
   - c) Quantum Operating System
   - d) Quality Operating Service
   - **Answer**: a) Quality of Service

## References and Further Reading

- ROS 2 Documentation: https://docs.ros.org/en/humble/
- ROS 2 Design: https://design.ros2.org/
- Programming Robots with ROS by Morgan Quigley et al.
- Effective Robotics Programming with ROS by Anil Mahtani et al.