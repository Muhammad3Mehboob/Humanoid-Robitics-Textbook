---
sidebar_position: 3
description: "Advanced ROS 2 concepts including actions, sensors integration, and real-time systems"
---

# ROS 2 Actions, Sensors Integration, and Real-time Systems

## Learning Objectives

By the end of this chapter, you will be able to:
- Implement and use ROS 2 actions for complex robot tasks
- Integrate various sensor types with ROS 2 systems
- Design real-time systems with ROS 2 for robotics applications
- Apply Quality of Service (QoS) policies for sensor data
- Create robust sensor processing pipelines in ROS 2

## Prerequisites

Before starting this chapter, you should:
- Have completed ROS 2 basics (Weeks 3-4)
- Be familiar with ROS 2 nodes, topics, services, and basic actions
- Understand fundamental sensor types and their applications in robotics
- Have basic knowledge of real-time systems concepts

## Theory

ROS 2 actions, sensors integration, and real-time systems form the core of practical robotic applications. These components work together to enable robots to perceive their environment, make decisions, and execute complex tasks with timing constraints.

### ROS 2 Actions in Depth

Actions in ROS 2 are designed for long-running tasks that require feedback during execution and the ability to be canceled. They are essential for robotics applications where tasks like navigation, manipulation, or data collection take significant time to complete.

**Action States:**
- **Goal**: Request sent to initiate the action
- **Feedback**: Periodic updates on task progress
- **Result**: Final outcome when the task completes
- **Cancel**: Ability to terminate a running action
- **Accept/Reject**: Server can accept or reject incoming goals

**Action Server Implementation:**
- Handles goal requests and manages execution
- Provides feedback during task execution
- Returns results when tasks complete
- Supports cancellation requests
- Manages multiple concurrent action requests

**Action Client Implementation:**
- Sends goal requests to action servers
- Receives feedback during execution
- Gets final results when tasks complete
- Can cancel running actions
- Handles goal acceptance/rejection

### Sensor Integration in ROS 2

Sensors are the eyes and ears of robotic systems. ROS 2 provides standardized message types and integration patterns for various sensor modalities:

**Common Sensor Types:**
- **IMU (Inertial Measurement Unit)**: Measures acceleration, angular velocity, and orientation
- **LIDAR**: Provides 2D/3D distance measurements for mapping and navigation
- **Cameras**: Visual sensors for object recognition, tracking, and navigation
- **Encoders**: Measure joint positions and velocities in robotic manipulators
- **Force/Torque Sensors**: Measure interaction forces between robot and environment
- **GPS**: Provides global positioning information
- **Ultrasonic/Rangefinders**: Measure distances to obstacles

**Sensor Message Types:**
- `sensor_msgs/Imu`: Inertial measurement data
- `sensor_msgs/LaserScan`: 2D laser scanner data
- `sensor_msgs/PointCloud2`: 3D point cloud data
- `sensor_msgs/Image`: Camera image data
- `sensor_msgs/JointState`: Joint positions, velocities, and efforts
- `geometry_msgs/Vector3Stamped`: Stamped vector measurements

### Real-time Systems in ROS 2

Real-time systems in robotics require deterministic behavior with guaranteed timing constraints. ROS 2 provides mechanisms to support real-time requirements:

**Real-time Considerations:**
- **Deterministic Timing**: Ensuring operations complete within specified time bounds
- **Priority Scheduling**: Assigning priorities to different tasks and processes
- **Memory Management**: Avoiding dynamic allocation during critical sections
- **Interrupt Handling**: Proper handling of hardware interrupts
- **Communication Latency**: Minimizing delays in inter-process communication

**ROS 2 Real-time Features:**
- **Real-time Capable Nodes**: Support for real-time scheduling policies
- **QoS Policies**: Configurable reliability and deadline settings
- **Memory Management**: Support for memory pools and pre-allocated buffers
- **Threading Models**: Configurable executor and callback groups

### Quality of Service (QoS) for Sensors

QoS policies in ROS 2 allow fine-tuning of communication behavior for different sensor requirements:

**Reliability Policy:**
- **Reliable**: All messages are guaranteed to be delivered
- **Best Effort**: Messages may be lost, suitable for high-frequency data

**Durability Policy:**
- **Transient Local**: Late-joining subscribers receive last known value
- **Volatile**: Only new messages are available to subscribers

**History Policy:**
- **Keep All**: Store all messages (memory intensive)
- **Keep Last**: Store only the most recent messages

**Deadline Policy:**
- Specifies maximum time between consecutive messages
- Helps detect sensor failures or communication issues

## Diagrams and Architecture

```
[ROS 2 Sensor Integration Architecture]
┌─────────────────────────────────────────────────────────┐
│                    Sensor System                        │
├─────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐     │
│  │   LIDAR     │  │   Camera    │  │    IMU      │     │
│  │  Driver     │  │  Driver     │  │  Driver     │     │
│  └─────┬───────┘  └─────┬───────┘  └─────┬───────┘     │
│        │                │                │             │
│        ▼                ▼                ▼             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐     │
│  │sensor_msgs/ │  │sensor_msgs/ │  │sensor_msgs/ │     │
│  │LaserScan    │  │Image        │  │Imu          │     │
│  └─────┬───────┘  └─────┬───────┘  └─────┬───────┘     │
│        │                │                │             │
│        └────────────────┼────────────────┘             │
│                         ▼                              │
│  ┌─────────────────────────────────────────────────┐   │
│  │              Sensor Processing Node             │   │
│  │                                                 │   │
│  │  ┌─────────────┐  ┌─────────────┐              │   │
│  │  │  Filtering  │  │  Fusion     │              │   │
│  │  │             │  │             │              │   │
│  │  └─────────────┘  └─────────────┘              │   │
│  │                                                 │   │
│  │  ┌─────────────────────────────────────────┐    │   │
│  │  │         Processed Data Topics           │    │   │
│  │  │ geometry_msgs/Pose │ nav_msgs/Odometry │    │   │
│  │  └─────────────────────────────────────────┘    │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### Action Server Architecture

```
[ROS 2 Action Server]
┌─────────────────────────────────────────────────────────┐
│                    Action Server                        │
├─────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────┐│
│  │              Goal Processing                        ││
│  │                                                     ││
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ ││
│  │  │ Goal        │  │ Goal        │  │ Goal        │ ││
│  │  │ Queue       │  │ Handler     │  │ Executor    │ ││
│  │  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘ ││
│  │         │                │                │        ││
│  │         ▼                ▼                ▼        ││
│  │    ┌─────────┐    ┌─────────────┐    ┌─────────┐  ││
│  │    │ Accept/ │    │ Execute     │    │ Send    │  ││
│  │    │ Reject  │    │ Task        │    │ Result  │  ││
│  │    └─────────┘    └─────────────┘    └─────────┘  ││
│  └─────────────────────────────────────────────────────┘│
│                                                         │
│  ┌─────────────────────────────────────────────────────┐│
│  │              Feedback Loop                          ││
│  │                                                     ││
│  │  ┌─────────────┐    ┌─────────────┐    ┌─────────┐ ││
│  │  │  Publish    │────│   Task      │────│  Check  │ ││
│  │  │  Feedback   │    │   Status    │    │ Cancel  │ ││
│  │  └─────────────┘    └─────────────┘    └─────────┘ ││
│  └─────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────┘
```

## Practical Labs

### Lab Exercise 1: Implementing a Sensor Processing Pipeline

**Objective**: Create a complete sensor processing pipeline that integrates multiple sensor types.

**Steps**:
1. Set up a simulated robot with multiple sensors (LIDAR, IMU, camera)
2. Create individual sensor driver nodes that publish standard ROS 2 messages
3. Implement a sensor fusion node that combines data from different sensors
4. Add filtering capabilities (e.g., Kalman filter for position estimation)
5. Visualize the processed sensor data using RViz2
6. Test the pipeline with different sensor configurations
7. Analyze the timing and performance of the sensor processing
8. Implement error handling for sensor failures

**Expected Results**: You should have a working sensor pipeline that combines multiple sensor inputs into a coherent representation of the robot's state and environment.

### Lab Exercise 2: Real-time Action Server Implementation

**Objective**: Implement a real-time action server for robot navigation with timing constraints.

**Steps**:
1. Create an action definition for navigation tasks: `action/RealTimeNavigation.action`
   - Goal: target position, maximum execution time, priority level
   - Feedback: current position, estimated time remaining, obstacle detection
   - Result: success/failure, final position, execution statistics
2. Implement a real-time action server with proper QoS settings
3. Configure the server to handle timing constraints and deadlines
4. Create a client that sends navigation goals with different priority levels
5. Implement priority-based goal handling in the server
6. Add real-time scheduling policies to the action server
7. Test the system under different load conditions
8. Measure and analyze the timing performance

**Expected Results**: The action server should handle navigation tasks with predictable timing behavior and proper priority handling.

## Example Code

```python
# Example: Advanced sensor fusion node with real-time considerations
import rclpy
from rclpy.node import Node
from rclpy.qos import QoSProfile, ReliabilityPolicy, DurabilityPolicy
from sensor_msgs.msg import Imu, LaserScan
from geometry_msgs.msg import PoseStamped, Twist
from nav_msgs.msg import Odometry
import numpy as np
from scipy.spatial.transform import Rotation as R
import threading
import time

class SensorFusionNode(Node):
    def __init__(self):
        super().__init__('sensor_fusion_node')

        # Configure QoS for different sensor types
        # LIDAR: Best effort due to high frequency
        lidar_qos = QoSProfile(
            depth=10,
            reliability=ReliabilityPolicy.BEST_EFFORT,
            durability=DurabilityPolicy.VOLATILE
        )

        # IMU: Reliable for safety-critical data
        imu_qos = QoSProfile(
            depth=10,
            reliability=ReliabilityPolicy.RELIABLE,
            durability=DurabilityPolicy.VOLATILE
        )

        # Create subscriptions
        self.imu_sub = self.create_subscription(
            Imu,
            '/imu/data',
            self.imu_callback,
            imu_qos
        )

        self.lidar_sub = self.create_subscription(
            LaserScan,
            '/scan',
            self.lidar_callback,
            lidar_qos
        )

        # Create publishers
        self.odom_pub = self.create_publisher(Odometry, '/fused_odom', 10)
        self.pose_pub = self.create_publisher(PoseStamped, '/estimated_pose', 10)

        # Initialize state variables
        self.current_pose = np.array([0.0, 0.0, 0.0])  # x, y, theta
        self.current_velocity = np.array([0.0, 0.0, 0.0])  # vx, vy, omega
        self.imu_data = None
        self.lidar_data = None

        # Timing for real-time processing
        self.processing_timer = self.create_timer(0.05, self.process_sensors)  # 20 Hz
        self.last_update_time = self.get_clock().now()

        # Lock for thread safety
        self.data_lock = threading.RLock()

        self.get_logger().info('Sensor Fusion Node initialized')

    def imu_callback(self, msg):
        """Process IMU data with real-time considerations"""
        with self.data_lock:
            # Extract orientation from quaternion
            quat = [msg.orientation.x, msg.orientation.y,
                   msg.orientation.z, msg.orientation.w]
            r = R.from_quat(quat)
            euler = r.as_euler('xyz', degrees=False)

            # Extract angular velocity and linear acceleration
            self.imu_data = {
                'orientation': euler,
                'angular_velocity': np.array([
                    msg.angular_velocity.x,
                    msg.angular_velocity.y,
                    msg.angular_velocity.z
                ]),
                'linear_acceleration': np.array([
                    msg.linear_acceleration.x,
                    msg.linear_acceleration.y,
                    msg.linear_acceleration.z
                ])
            }

    def lidar_callback(self, msg):
        """Process LIDAR data efficiently"""
        with self.data_lock:
            # Store essential LIDAR information
            self.lidar_data = {
                'ranges': np.array(msg.ranges),
                'intensities': np.array(msg.intensities),
                'angle_min': msg.angle_min,
                'angle_max': msg.angle_max,
                'angle_increment': msg.angle_increment,
                'time_increment': msg.time_increment,
                'scan_time': msg.scan_time,
                'range_min': msg.range_min,
                'range_max': msg.range_max
            }

    def process_sensors(self):
        """Main sensor processing loop with real-time constraints"""
        current_time = self.get_clock().now()

        # Check timing constraints
        time_diff = (current_time - self.last_update_time).nanoseconds / 1e9
        if time_diff > 0.1:  # More than 100ms since last update
            self.get_logger().warn('Sensor processing delayed!')

        with self.data_lock:
            # Perform sensor fusion
            if self.imu_data is not None:
                # Update pose using IMU data (simplified)
                dt = time_diff
                if dt > 0:
                    # Integrate angular velocity for orientation
                    self.current_pose[2] += self.imu_data['angular_velocity'][2] * dt

                    # Update velocity using linear acceleration
                    self.current_velocity[0:2] += self.imu_data['linear_acceleration'][0:2] * dt

        # Publish fused data
        self.publish_odometry(current_time)
        self.publish_pose(current_time)

        self.last_update_time = current_time

    def publish_odometry(self, timestamp):
        """Publish odometry message"""
        odom_msg = Odometry()
        odom_msg.header.stamp = timestamp.to_msg()
        odom_msg.header.frame_id = 'odom'
        odom_msg.child_frame_id = 'base_link'

        # Position
        odom_msg.pose.pose.position.x = self.current_pose[0]
        odom_msg.pose.pose.position.y = self.current_pose[1]

        # Orientation (convert from euler to quaternion)
        r = R.from_euler('z', self.current_pose[2])
        quat = r.as_quat()
        odom_msg.pose.pose.orientation.x = quat[0]
        odom_msg.pose.pose.orientation.y = quat[1]
        odom_msg.pose.pose.orientation.z = quat[2]
        odom_msg.pose.pose.orientation.w = quat[3]

        # Velocity
        odom_msg.twist.twist.linear.x = self.current_velocity[0]
        odom_msg.twist.twist.linear.y = self.current_velocity[1]
        odom_msg.twist.twist.angular.z = self.current_velocity[2]

        self.odom_pub.publish(odom_msg)

    def publish_pose(self, timestamp):
        """Publish pose message"""
        pose_msg = PoseStamped()
        pose_msg.header.stamp = timestamp.to_msg()
        pose_msg.header.frame_id = 'odom'

        pose_msg.pose.position.x = self.current_pose[0]
        pose_msg.pose.position.y = self.current_pose[1]

        r = R.from_euler('z', self.current_pose[2])
        quat = r.as_quat()
        pose_msg.pose.orientation.x = quat[0]
        pose_msg.pose.orientation.y = quat[1]
        pose_msg.pose.orientation.z = quat[2]
        pose_msg.pose.orientation.w = quat[3]

        self.pose_pub.publish(pose_msg)


def main(args=None):
    rclpy.init(args=args)

    # Use MultiThreadedExecutor for better real-time performance
    executor = rclpy.executors.MultiThreadedExecutor(num_threads=4)

    node = SensorFusionNode()
    executor.add_node(node)

    try:
        executor.spin()
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
```

```python
# Example: Real-time action server for robot navigation
import rclpy
from rclpy.action import ActionServer, CancelResponse, GoalResponse
from rclpy.node import Node
from rclpy.qos import QoSProfile
from rclpy.callback_groups import ReentrantCallbackGroup
from rclpy.executors import MultiThreadedExecutor

from example_interfaces.action import Fibonacci
from geometry_msgs.msg import Twist
from sensor_msgs.msg import LaserScan
import threading
import time
from enum import Enum


class NavigationState(Enum):
    IDLE = 1
    MOVING = 2
    OBSTACLE_DETECTED = 3
    GOAL_REACHED = 4
    CANCELED = 5


class RealTimeNavigationActionServer(Node):
    def __init__(self):
        super().__init__('real_time_navigation_action_server')

        # Create action server with real-time considerations
        self._action_server = ActionServer(
            self,
            Fibonacci,  # Using Fibonacci as example - would be custom navigation action
            'real_time_navigation',
            self.execute_callback,
            goal_callback=self.goal_callback,
            cancel_callback=self.cancel_callback,
            callback_group=ReentrantCallbackGroup()
        )

        # Robot state
        self.current_position = [0.0, 0.0]
        self.target_position = [0.0, 0.0]
        self.navigation_state = NavigationState.IDLE
        self.navigation_lock = threading.Lock()

        # Publishers and subscribers for real-time control
        self.cmd_vel_pub = self.create_publisher(Twist, '/cmd_vel', 10)
        self.lidar_sub = self.create_subscription(
            LaserScan, '/scan', self.lidar_callback, 10)

        # Real-time timer for navigation control
        self.navigation_timer = self.create_timer(0.1, self.navigation_control_loop)

        self.get_logger().info('Real-time navigation action server initialized')

    def goal_callback(self, goal_request):
        """Accept or reject goal based on current state"""
        self.get_logger().info(f'Received goal request with order: {goal_request.order}')

        # Check if we can accept the goal (not already navigating)
        with self.navigation_lock:
            if self.navigation_state == NavigationState.IDLE:
                return GoalResponse.ACCEPT
            else:
                return GoalResponse.REJECT

    def cancel_callback(self, goal_handle):
        """Accept or reject cancel request"""
        self.get_logger().info('Received cancel request')
        return CancelResponse.ACCEPT

    async def execute_callback(self, goal_handle):
        """Execute the navigation goal with real-time constraints"""
        self.get_logger().info('Executing navigation goal...')

        feedback_msg = Fibonacci.Feedback()
        result_msg = Fibonacci.Result()

        # Extract goal parameters
        order = goal_handle.request.order

        with self.navigation_lock:
            self.navigation_state = NavigationState.MOVING
            self.target_position = [float(order), float(order)]  # Example target

        # Navigation execution loop
        sequence = [0, 1]

        for i in range(1, order):
            # Check for cancellation
            if goal_handle.is_cancel_requested:
                with self.navigation_lock:
                    self.navigation_state = NavigationState.CANCELED
                    goal_handle.canceled()

                    # Stop robot
                    stop_msg = Twist()
                    self.cmd_vel_pub.publish(stop_msg)

                    result_msg.sequence = sequence
                    self.get_logger().info('Navigation goal canceled')
                    return result_msg

            # Add next Fibonacci number
            sequence.append(sequence[i] + sequence[i-1])

            # Publish feedback
            feedback_msg.sequence = sequence
            goal_handle.publish_feedback(feedback_msg)

            self.get_logger().info(f'Feedback: {sequence}')

            # Simulate navigation delay
            time.sleep(0.5)

        # Check if goal was reached successfully
        with self.navigation_lock:
            if self.navigation_state != NavigationState.CANCELED:
                self.navigation_state = NavigationState.GOAL_REACHED
                goal_handle.succeed()

                # Stop robot at goal
                stop_msg = Twist()
                self.cmd_vel_pub.publish(stop_msg)

                result_msg.sequence = sequence
                self.get_logger().info(f'Result: {sequence}')

        return result_msg

    def lidar_callback(self, msg):
        """Process LIDAR data for obstacle detection"""
        # Simple obstacle detection
        min_distance = min([r for r in msg.ranges if 0.1 < r < 10.0], default=float('inf'))

        with self.navigation_lock:
            if min_distance < 0.5 and self.navigation_state == NavigationState.MOVING:
                self.navigation_state = NavigationState.OBSTACLE_DETECTED
                self.get_logger().warn('Obstacle detected! Stopping robot.')

                # Stop robot
                stop_msg = Twist()
                self.cmd_vel_pub.publish(stop_msg)

    def navigation_control_loop(self):
        """Real-time navigation control loop"""
        with self.navigation_lock:
            if self.navigation_state == NavigationState.MOVING:
                # Simple proportional controller to move towards target
                dx = self.target_position[0] - self.current_position[0]
                dy = self.target_position[1] - self.current_position[1]

                cmd_msg = Twist()
                cmd_msg.linear.x = min(0.5, max(-0.5, 0.5 * dx))  # Limit speed
                cmd_msg.angular.z = min(1.0, max(-1.0, 2.0 * dy))  # Limit rotation

                self.cmd_vel_pub.publish(cmd_msg)

                # Update position (simplified - in real system this would come from odometry)
                self.current_position[0] += cmd_msg.linear.x * 0.1
                self.current_position[1] += cmd_msg.angular.z * 0.1


def main(args=None):
    rclpy.init(args=args)

    # Use MultiThreadedExecutor for real-time performance
    node = RealTimeNavigationActionServer()
    executor = MultiThreadedExecutor(num_threads=4)
    executor.add_node(node)

    try:
        executor.spin()
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
```

## Assignments

### Assignment 1: Advanced Sensor Integration System

**Difficulty**: Medium

**Description**: Design and implement a comprehensive sensor integration system that handles multiple sensor types with appropriate QoS policies.

1. Create a system that integrates LIDAR, IMU, camera, and encoder data
2. Implement proper QoS policies for each sensor type based on requirements
3. Design a sensor fusion algorithm that combines sensor data effectively
4. Add real-time processing capabilities with timing constraints
5. Implement error detection and recovery mechanisms for sensor failures
6. Create visualization tools to display the fused sensor data
7. Analyze the performance and timing characteristics of your system

**Deliverables**: Complete sensor integration package, performance analysis, and documentation

### Assignment 2: Real-time Robotic Control System

**Difficulty**: Hard

**Description**: Design a complete real-time robotic control system with sensor integration and action-based task execution.

1. Implement a real-time control system for a mobile robot
2. Integrate multiple sensors with appropriate timing constraints
3. Create action servers for navigation, manipulation, and other tasks
4. Implement real-time scheduling and priority management
5. Add safety mechanisms and emergency stop capabilities
6. Design a fault-tolerant system that handles sensor failures
7. Test the system with various timing constraints and load conditions
8. Document the real-time performance characteristics

**Deliverables**: Complete real-time control system, performance benchmarks, safety analysis, and technical documentation

## Summary

ROS 2 actions, sensors integration, and real-time systems are fundamental components of modern robotics applications. Actions provide a powerful mechanism for handling long-running tasks with feedback and cancellation capabilities, essential for complex robotic operations.

Sensor integration in ROS 2 follows standardized message types and QoS policies that allow for efficient and reliable data exchange. Proper selection of QoS policies based on sensor characteristics and application requirements is crucial for system performance.

Real-time systems in robotics require careful attention to timing constraints, scheduling policies, and deterministic behavior. ROS 2 provides the necessary tools and frameworks to build real-time capable robotic applications while maintaining the flexibility of the ROS ecosystem.

The combination of these technologies enables the development of sophisticated robotic systems that can perceive their environment, make decisions, and execute complex tasks reliably and efficiently.

## Quiz Questions

1. What are the three main components of a ROS 2 action?
   - a) Publisher, subscriber, service
   - b) Goal, feedback, result
   - c) Node, topic, message
   - d) Timer, callback, executor
   - **Answer**: b) Goal, feedback, result

2. Which QoS policy would be most appropriate for high-frequency LIDAR data?
   - a) Reliable with transient durability
   - b) Best effort with volatile durability
   - c) Reliable with volatile durability
   - d) Best effort with transient durability
   - **Answer**: b) Best effort with volatile durability

3. What is the main advantage of using actions over services for long-running tasks?
   - a) Actions are faster than services
   - b) Actions provide feedback during execution and can be canceled
   - c) Actions use less memory than services
   - d) Actions are only available in ROS 2
   - **Answer**: b) Actions provide feedback during execution and can be canceled

## References and Further Reading

- ROS 2 Quality of Service: https://docs.ros.org/en/humble/Concepts/About-Quality-of-Service-Settings.html
- Real-time ROS 2: https://docs.ros.org/en/humble/How-To-Guides/Real-time-performance.html
- Sensor Integration in ROS: Effective Robotics Programming with ROS
- Real-time Systems Design and Analysis by Phillip Laplante