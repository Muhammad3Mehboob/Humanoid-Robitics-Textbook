---
title: ROS 2 Nodes and Communication Patterns
description: Deep dive into ROS 2 nodes, topics, services, and actions for robot communication
---

# ROS 2 Nodes and Communication Patterns

## Learning Objectives

By the end of this chapter, students will be able to:
- Design and implement ROS 2 nodes with proper lifecycle management
- Implement publish-subscribe communication using topics
- Create and use service-based communication patterns
- Develop action-based communication for long-running tasks
- Understand Quality of Service (QoS) settings and their applications

## Theory

Effective communication between different components of a robotic system is crucial for creating complex and robust robot behavior. ROS 2 provides several communication patterns to facilitate this interaction, each designed for specific use cases and requirements.

### Node Lifecycle Management

ROS 2 nodes can have an optional lifecycle that allows for more sophisticated state management. The lifecycle states include:
- Unconfigured
- Inactive
- Active
- Finalized

This lifecycle enables nodes to manage resources more effectively and coordinate with other nodes during startup and shutdown.

### Communication Patterns

ROS 2 provides four primary communication patterns:

#### Topics (Publish-Subscribe)
- Asynchronous, one-to-many communication
- Used for streaming data like sensor readings or robot state
- Provides real-time capabilities with configurable QoS settings

#### Services (Request-Response)
- Synchronous, one-to-one communication
- Used for tasks that require a response before continuing
- Similar to a function call across the network

#### Actions (Goal-Feedback-Result)
- Asynchronous, long-running tasks with feedback
- Used for tasks that take time to complete and may be canceled
- Provides goal, feedback, and result interfaces

#### Parameters (Configuration)
- Used for configuring node behavior
- Supports dynamic reconfiguration during runtime

### Quality of Service (QoS) Settings

QoS settings allow for fine-tuning communication behavior:

- **Reliability**: Whether messages are delivered reliably or best-effort
- **Durability**: Whether late-joining subscribers receive old messages
- **History**: How many messages to store for delivery
- **Deadline**: Maximum time between consecutive messages
- **Liveliness**: How to determine if a publisher is alive

## Examples

### Example 1: Lifecycle Node Implementation

```python
import rclpy
from rclpy.lifecycle import LifecycleNode, LifecycleState, TransitionCallbackReturn
from rclpy.lifecycle import Publisher
from std_msgs.msg import String

class LifecyclePublisher(LifecycleNode):
    def __init__(self):
        super().__init__('lifecycle_publisher')
        self.publisher: Publisher = None

    def on_configure(self, state: LifecycleState) -> TransitionCallbackReturn:
        self.get_logger().info(f'Configuring {self.get_name()}')
        self.publisher = self.create_lifecycle_publisher(String, 'lifecycle_chatter', 10)
        return TransitionCallbackReturn.SUCCESS

    def on_activate(self, state: LifecycleState) -> TransitionCallbackReturn:
        self.get_logger().info(f'Activating {self.get_name()}')
        # Activate the publisher
        self.publisher.activate()
        # Create a timer to publish messages
        self.timer = self.create_timer(1.0, self.timer_callback)
        return TransitionCallbackReturn.SUCCESS

    def on_deactivate(self, state: LifecycleState) -> TransitionCallbackReturn:
        self.get_logger().info(f'Deactivating {self.get_name()}')
        # Deactivate the publisher
        self.publisher.deactivate()
        # Destroy the timer
        self.destroy_timer(self.timer)
        return TransitionCallbackReturn.SUCCESS

    def on_cleanup(self, state: LifecycleState) -> TransitionCallbackReturn:
        self.get_logger().info(f'Cleaning up {self.get_name()}')
        # Destroy the publisher
        self.destroy_publisher(self.publisher)
        return TransitionCallbackReturn.SUCCESS

    def timer_callback(self):
        if self.publisher is not None and self.publisher.is_activated:
            msg = String()
            msg.data = f'Lifecycle message {self.get_clock().now().seconds_nanoseconds()}'
            self.publisher.publish(msg)

def main(args=None):
    rclpy.init(args=args)
    node = LifecyclePublisher()
    rclpy.spin(node)
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Example 2: Service Server and Client

**Service Server:**
```python
import rclpy
from rclpy.node import Node
from example_interfaces.srv import AddTwoInts

class MinimalService(Node):
    def __init__(self):
        super().__init__('minimal_service')
        self.srv = self.create_service(AddTwoInts, 'add_two_ints', self.add_two_ints_callback)

    def add_two_ints_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info(f'Returning {response.sum}')
        return response

def main(args=None):
    rclpy.init(args=args)
    minimal_service = MinimalService()
    rclpy.spin(minimal_service)
    minimal_service.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

**Service Client:**
```python
import sys
import rclpy
from rclpy.node import Node
from example_interfaces.srv import AddTwoInts

class MinimalClient(Node):
    def __init__(self):
        super().__init__('minimal_client')
        self.cli = self.create_client(AddTwoInts, 'add_two_ints')
        while not self.cli.wait_for_service(timeout_sec=1.0):
            self.get_logger().info('Service not available, waiting again...')
        self.req = AddTwoInts.Request()

    def send_request(self, a, b):
        self.req.a = a
        self.req.b = b
        self.future = self.cli.call_async(self.req)
        rclpy.spin_until_future_complete(self, self.future)
        return self.future.result()

def main():
    rclpy.init()
    minimal_client = MinimalClient()
    response = minimal_client.send_request(int(sys.argv[1]), int(sys.argv[2]))
    minimal_client.get_logger().info(f'Result: {response.sum}')
    minimal_client.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Code Samples

### Implementing an Action Server

```python
import time
import rclpy
from rclpy.action import ActionServer, CancelResponse, GoalResponse
from rclpy.node import Node
from rclpy.callback_groups import ReentrantCallbackGroup
from rclpy.executors import MultiThreadedExecutor

from example_interfaces.action import Fibonacci


class FibonacciActionServer(Node):
    def __init__(self):
        super().__init__('fibonacci_action_server')
        self._action_server = ActionServer(
            self,
            Fibonacci,
            'fibonacci',
            execute_callback=self.execute_callback,
            callback_group=ReentrantCallbackGroup(),
            goal_callback=self.goal_callback,
            cancel_callback=self.cancel_callback)

    def destroy(self):
        self._action_server.destroy()
        super().destroy_node()

    def goal_callback(self, goal_request):
        self.get_logger().info('Received goal request')
        return GoalResponse.ACCEPT

    def cancel_callback(self, goal_handle):
        self.get_logger().info('Received cancel request')
        return CancelResponse.ACCEPT

    async def execute_callback(self, goal_handle):
        self.get_logger().info('Executing goal...')

        feedback_msg = Fibonacci.Feedback()
        feedback_msg.sequence = [0, 1]

        for i in range(1, goal_handle.request.order):
            if goal_handle.is_cancel_requested:
                goal_handle.canceled()
                self.get_logger().info('Goal canceled')
                return Fibonacci.Result()

            feedback_msg.sequence.append(
                feedback_msg.sequence[i] + feedback_msg.sequence[i-1])

            self.get_logger().info(f'Publishing feedback: {feedback_msg.sequence}')
            goal_handle.publish_feedback(feedback_msg)

            time.sleep(1)

        goal_handle.succeed()
        result = Fibonacci.Result()
        result.sequence = feedback_msg.sequence
        self.get_logger().info(f'Returning result: {result.sequence}')

        return result


def main(args=None):
    rclpy.init(args=args)
    fibonacci_action_server = FibonacciActionServer()

    executor = MultiThreadedExecutor()
    rclpy.spin(fibonacci_action_server, executor=executor)

    fibonacci_action_server.destroy()
    rclpy.shutdown()


if __name__ == '__main__':
    main()
```

### Using QoS Profiles for Different Scenarios

```python
from rclpy.qos import QoSProfile, QoSReliabilityPolicy, QoSHistoryPolicy, QoSDurabilityPolicy

# For sensor data that must be delivered reliably
sensor_qos = QoSProfile(
    depth=10,
    reliability=QoSReliabilityPolicy.RELIABLE,
    history=QoSHistoryPolicy.KEEP_LAST,
    durability=QoSDurabilityPolicy.VOLATILE
)

# For less critical status updates (best effort)
status_qos = QoSProfile(
    depth=5,
    reliability=QoSReliabilityPolicy.BEST_EFFORT,
    history=QoSHistoryPolicy.KEEP_LAST,
    durability=QoSDurabilityPolicy.VOLATILE
)

# For configuration parameters that should be kept
config_qos = QoSProfile(
    depth=1,
    reliability=QoSReliabilityPolicy.RELIABLE,
    history=QoSHistoryPolicy.KEEP_ALL,
    durability=QoSDurabilityPolicy.TRANSIENT_LOCAL
)
```

## Hands-on Lab

### Lab Exercise: Implementing All Communication Patterns

In this lab, you will implement a complete ROS 2 system that demonstrates all communication patterns.

#### Setup Requirements
- Computer with ROS 2 installed
- Basic knowledge of Python and ROS 2 concepts

#### Steps
1. Create a new ROS 2 package for the lab:
   ```bash
   cd ~/ros2_ws/src
   ros2 pkg create --build-type ament_python communication_lab
   ```

2. Implement a node that demonstrates:
   - Topic publishing (sensor data)
   - Topic subscription (robot state)
   - Service server and client (robot control commands)
   - Action server and client (navigation tasks)
   - Parameter server (robot configuration)

3. Create a launch file to start all nodes with appropriate QoS settings

4. Test the system using ROS 2 command-line tools:
   ```bash
   ros2 run communication_lab publisher_node
   ros2 run communication_lab subscriber_node
   ros2 service call /robot_control example_interfaces/srv/SetBool "{data: true}"
   ros2 action send_goal /navigate example_interfaces/action/Fibonacci "{order: 5}"
   ros2 param set /robot_params max_velocity 1.0
   ```

5. Use ROS 2 tools to inspect the system:
   ```bash
   ros2 node list
   ros2 topic list
   ros2 service list
   ros2 action list
   ros2 param list
   ```

#### Expected Outcome

Students should have a complete ROS 2 system that demonstrates all communication patterns. They should understand when to use each pattern and how to configure QoS settings appropriately for different use cases.

## Assignments

### Assignment 1: Communication Pattern Selection

Analyze a robotic system of your choice (e.g., autonomous delivery robot, warehouse automation system, etc.) and design the communication architecture. For each interaction in the system, specify:
- Which communication pattern to use (topic, service, action, parameter)
- Justification for the choice
- Appropriate QoS settings
- Potential issues with the chosen approach

### Assignment 2: Advanced QoS Configuration

Research and implement an advanced QoS configuration for a safety-critical robotic system. Consider:
- How to ensure critical safety messages are always delivered
- How to handle system overload scenarios
- How to maintain communication during network degradation
- How to implement redundancy in communication
- Document your design decisions and trade-offs

## Quiz

### Multiple Choice Questions

1. Which communication pattern is best for streaming sensor data?
   - A) Services
   - B) Actions
   - C) Topics
   - D) Parameters

2. What does QoS stand for in ROS 2?
   - A) Quality of Service
   - B) Quick Operating System
   - C) Quantum Operations System
   - D) Quality Operating Standards

3. Which communication pattern is appropriate for a long-running task with feedback?
   - A) Topics
   - B) Services
   - C) Actions
   - D) Parameters

4. What is the default durability setting in ROS 2?
   - A) TRANSIENT_LOCAL
   - B) VOLATILE
   - C) PERSISTENT
   - D) DURABLE

5. In the ROS 2 lifecycle, which state is reached after on_configure?
   - A) Active
   - B) Finalized
   - C) Inactive
   - D) Unconfigured

## Glossary

- **Node Lifecycle**: A set of states and transitions that a ROS 2 node can go through, enabling better resource management.
- **Quality of Service (QoS)**: Configurable policies that define how messages are delivered in terms of reliability, durability, history, etc.
- **Reliability Policy**: QoS policy determining whether messages are delivered reliably or with best-effort.
- **Durability Policy**: QoS policy determining whether late-joining subscribers receive historical messages.
- **Action**: A communication pattern for long-running tasks that provides feedback and goal management.
- **Lifecycle Node**: A node that implements a defined lifecycle with specific states and transitions.

## References

1. MXAvila. (2021). ROS 2 Essentials. Packt Publishing.
2. Faconti, G., et al. (2018). Open Robotics Quality Assurance. Journal of Open Research Software, 6(1), 3.
3. ROS 2 Documentation. (2023). Quality of Service. https://docs.ros.org/en/rolling/Concepts/About-Quality-of-Service-Settings.html
4. Macenski, S. (2020). ROS 2 Design: Lifecycle Nodes. https://design.ros2.org/articles/node_lifecycle.html
5. Quigley, M., et al. (2009). ROS: an open-source Robot Operating System. ICRA Workshop on Open Source Software.