---
sidebar_position: 2
description: "Humanoid robotics kinematics and locomotion principles and implementation"
---

# Humanoid Robotics: Kinematics and Locomotion

## Learning Objectives

By the end of this chapter, you will be able to:
- Understand the kinematic structure of humanoid robots and their degrees of freedom
- Implement forward and inverse kinematics solutions for humanoid robots
- Design and control locomotion patterns for bipedal walking
- Apply control strategies for stable humanoid movement
- Integrate humanoid kinematics with perception and AI systems
- Evaluate and optimize humanoid robot performance for various tasks

## Prerequisites

Before starting this chapter, you should:
- Have completed Vision-Language-Action integration (Week 11) and all previous modules
- Understand robotic kinematics and dynamics fundamentals
- Be familiar with control theory and feedback systems
- Have experience with multi-degree-of-freedom robotic systems
- Understand basic principles of bipedal locomotion and human movement

## Theory

Humanoid robotics represents one of the most challenging and fascinating areas of robotics, combining complex kinematics, dynamics, control theory, and human-inspired movement patterns. Humanoid robots are designed to mimic human form and function, enabling them to operate in human environments and interact with human-designed infrastructure.

### Humanoid Robot Kinematics

Humanoid robots have complex kinematic structures that mirror human anatomy:

**Degrees of Freedom (DOF)**: Humanoid robots typically have 20-40+ degrees of freedom distributed across:
- Legs (6-8 DOF each): Hip, knee, ankle joints for walking and balance
- Arms (6-7 DOF each): Shoulder, elbow, wrist joints for manipulation
- Torso (2-4 DOF): Trunk movement and balance adjustment
- Head (2-3 DOF): Vision system orientation and social interaction

**Kinematic Chains**: Humanoid robots consist of multiple kinematic chains:
- Lower body chain: Hip to foot for locomotion
- Upper body chain: Shoulder to hand for manipulation
- Full body chain: Coordination of all chains for complex tasks

### Forward Kinematics

Forward kinematics computes the position and orientation of end-effectors given joint angles:

**Transformation Matrices**: Each joint contributes a transformation matrix that describes its pose relative to its parent joint. The overall transformation from base to end-effector is the product of all individual transformations.

**DH Parameters**: Denavit-Hartenberg parameters provide a systematic method for defining the kinematic structure of each joint and link.

**Computational Efficiency**: For real-time humanoid control, efficient forward kinematics computation is essential, often implemented using optimized libraries or hardware acceleration.

### Inverse Kinematics

Inverse kinematics solves for joint angles required to achieve desired end-effector positions:

**Analytical Solutions**: For simple chains, closed-form solutions exist, but humanoid systems are typically too complex for analytical approaches.

**Numerical Methods**: Iterative methods like Jacobian-based techniques, Cyclic Coordinate Descent (CCD), and optimization-based approaches are commonly used.

**Multiple Objectives**: Humanoid IK must often satisfy multiple objectives simultaneously (end-effector position, balance, joint limits, obstacle avoidance).

### Bipedal Locomotion

Bipedal walking is one of the most complex challenges in humanoid robotics:

**Zero Moment Point (ZMP)**: A critical concept in bipedal locomotion that describes the point where the net moment of the ground reaction force is zero. Maintaining ZMP within the support polygon ensures dynamic stability.

**Walking Patterns**: Various approaches to bipedal locomotion:
- Pre-programmed walking patterns
- Capture point-based control
- Linear Inverted Pendulum Model (LIPM)
- Spring-Loaded Inverted Pendulum (SLIP)

**Gait Phases**: Bipedal walking consists of:
- Single support phase: One foot in contact with ground
- Double support phase: Both feet in contact
- Swing phase: Foot moving forward in air

### Balance and Postural Control

Maintaining balance is crucial for humanoid robots:

**Center of Mass (CoM) Control**: Managing the robot's center of mass to maintain stability.

**Ankle Strategies**: Using ankle joints to make small balance adjustments.

**Hip Strategies**: Using hip joints for larger balance corrections.

**Stepping Strategies**: Taking corrective steps when balance is compromised.

### Control Architectures

Humanoid robots typically employ hierarchical control architectures:

**High-Level Planner**: Generates overall movement plans and goals.

**Middle-Level Controller**: Translates high-level goals into joint-space trajectories.

**Low-Level Controller**: Executes joint-space commands with feedback control.

### Humanoid Robot Platforms

Common humanoid robot platforms include:

**NAO**: Small humanoid robot for research and education.
**Pepper**: Humanoid robot for human-robot interaction.
**Atlas**: Advanced humanoid robot by Boston Dynamics.
**Honda ASIMO**: One of the most famous humanoid robots.
**ROBOTIS OP3**: Open-source humanoid platform.

## Diagrams and Architecture

```
[Humanoid Robot Kinematic Structure]
                    Torso (Trunk)
                         |
                ┌────────┴────────┐
          Head(2-3DOF)      Arms(6-7DOF each)
                |                |
         Neck Joint           ┌───┴───┐
                             |       |
                       Shoulder   Elbow
                         Joint      Joint
                             |       |
                           Wrist   Forearm
                            Joint      |
                             |         |
                           Hand    End-Effector
                                    (Gripper)
                ┌─────────────┴─────────────┐
          Legs (6-8DOF each)        Legs (6-8DOF each)
                |                           |
         ┌──────┴──────┐             ┌──────┴──────┐
      Hip Joint    Hip Joint      Hip Joint    Hip Joint
         |             |              |             |
    Thigh Joint   Thigh Joint    Thigh Joint   Thigh Joint
         |             |              |             |
   Knee Joint    Knee Joint     Knee Joint    Knee Joint
         |             |              |             |
    Shank Joint   Shank Joint   Shank Joint   Shank Joint
         |             |              |             |
    Ankle Joint   Ankle Joint   Ankle Joint   Ankle Joint
         |             |              |             |
      Foot(6DOF)   Foot(6DOF)    Foot(6DOF)   Foot(6DOF)
```

### Bipedal Locomotion Control Architecture

```
[Locomotion Control Hierarchy]
┌─────────────────────────────────────────────────────────┐
│                    High-Level Planning                  │
│  ┌─────────────────┐  ┌─────────────────┐              │
│  │   Gait Planner  │  │   Footstep      │              │
│  │                 │  │   Planner       │              │
│  └─────────────────┘  └─────────────────┘              │
├─────────────────────────────────────────────────────────┤
│                   Mid-Level Control                     │
│  ┌─────────────────┐  ┌─────────────────┐              │
│  │   ZMP Controller│  │   Walking       │              │
│  │                 │  │   Pattern Gen.  │              │
│  └─────────────────┘  └─────────────────┘              │
├─────────────────────────────────────────────────────────┤
│                   Low-Level Control                     │
│  ┌─────────────────┐  ┌─────────────────┐              │
│  │  Joint Control  │  │   Balance       │              │
│  │                 │  │   Control       │              │
│  └─────────────────┘  └─────────────────┘              │
└─────────────────────────────────────────────────────────┘
```

## Practical Labs

### Lab Exercise 1: Forward and Inverse Kinematics for Humanoid Arms

**Objective**: Implement forward and inverse kinematics for a humanoid arm manipulator.

**Steps**:
1. Define the kinematic structure of a humanoid arm (shoulder, elbow, wrist joints)
2. Implement forward kinematics to compute end-effector position from joint angles
3. Implement inverse kinematics to compute joint angles for desired end-effector positions
4. Test with various target positions and orientations
5. Validate the solutions using simulation or visualization
6. Analyze the workspace and singularities of the arm
7. Optimize the IK solver for real-time performance
8. Test with obstacle avoidance constraints

**Expected Results**: Working forward and inverse kinematics implementations that can accurately compute arm positions and solve for joint angles in real-time.

### Lab Exercise 2: Bipedal Walking Pattern Generation

**Objective**: Implement a basic bipedal walking controller for a humanoid robot.

**Steps**:
1. Set up a humanoid robot model in simulation (Gazebo or other platform)
2. Implement a simple walking pattern generator:
   - Define step parameters (step length, step width, step height)
   - Generate foot trajectories for walking
   - Implement double and single support phases
3. Add balance control using ZMP principles
4. Test the walking controller with different parameters
5. Evaluate stability and walking performance
6. Add reactive balance adjustments for disturbances
7. Optimize the walking pattern for efficiency and stability
8. Compare different walking strategies

**Expected Results**: A humanoid robot that can execute stable bipedal walking with proper balance control and disturbance rejection.

## Example Code

```python
# Example: Humanoid robot kinematics implementation
import numpy as np
import math
from scipy.spatial.transform import Rotation as R
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import JointState
from geometry_msgs.msg import Pose, Point, Quaternion
from std_msgs.msg import Header
import time


class HumanoidKinematics:
    def __init__(self):
        # Define humanoid robot parameters (simplified 6-DOF leg)
        self.link_lengths = {
            'thigh': 0.4,    # Length from hip to knee
            'shank': 0.4,    # Length from knee to ankle
            'foot': 0.1      # Length from ankle to toe
        }

        # Joint limits (in radians)
        self.joint_limits = {
            'hip_yaw': (-0.5, 0.5),
            'hip_roll': (-0.4, 0.4),
            'hip_pitch': (-1.0, 0.8),
            'knee': (0.0, 2.0),
            'ankle_pitch': (-0.5, 0.5),
            'ankle_roll': (-0.3, 0.3)
        }

    def dh_transform(self, a, alpha, d, theta):
        """Calculate Denavit-Hartenberg transformation matrix"""
        return np.array([
            [np.cos(theta), -np.sin(theta)*np.cos(alpha), np.sin(theta)*np.sin(alpha), a*np.cos(theta)],
            [np.sin(theta), np.cos(theta)*np.cos(alpha), -np.cos(theta)*np.sin(alpha), a*np.sin(theta)],
            [0, np.sin(alpha), np.cos(alpha), d],
            [0, 0, 0, 1]
        ])

    def forward_kinematics(self, joint_angles):
        """
        Compute forward kinematics for humanoid leg
        joint_angles: [hip_yaw, hip_roll, hip_pitch, knee, ankle_pitch, ankle_roll]
        """
        # Extract joint angles
        hip_yaw, hip_roll, hip_pitch, knee, ankle_pitch, ankle_roll = joint_angles

        # Simplified leg model - from hip to foot
        T_hip = self.dh_transform(0, -np.pi/2, 0, hip_yaw)
        T_hip2 = self.dh_transform(0, np.pi/2, 0, hip_roll)
        T_hip3 = self.dh_transform(self.link_lengths['thigh'], 0, 0, hip_pitch)
        T_knee = self.dh_transform(self.link_lengths['shank'], 0, 0, knee)
        T_ankle = self.dh_transform(0, 0, 0, ankle_pitch)
        T_foot = self.dh_transform(self.link_lengths['foot'], 0, 0, ankle_roll)

        # Calculate total transformation
        T_total = T_hip @ T_hip2 @ T_hip3 @ T_knee @ T_ankle @ T_foot

        # Extract position and orientation
        position = T_total[:3, 3]
        rotation_matrix = T_total[:3, :3]

        # Convert rotation matrix to quaternion
        rotation = R.from_matrix(rotation_matrix)
        quaternion = rotation.as_quat()

        return position, quaternion

    def inverse_kinematics(self, target_position, target_orientation=None):
        """
        Compute inverse kinematics for humanoid leg
        target_position: desired foot position [x, y, z]
        target_orientation: desired foot orientation [qx, qy, qz, qw]
        """
        # Simplified inverse kinematics for 6-DOF leg
        # This is a basic implementation - real IK would be more complex
        x, y, z = target_position

        # Calculate hip_yaw (rotation in X-Y plane)
        hip_yaw = np.arctan2(y, x)

        # Calculate hip_roll (lateral movement)
        hip_roll = np.arctan2(z, np.sqrt(x**2 + y**2)) - np.pi/2

        # Calculate leg length projection
        leg_proj = np.sqrt(x**2 + y**2 + z**2)

        # Use law of cosines to find knee angle
        # This assumes simplified leg model
        a = self.link_lengths['thigh']
        b = self.link_lengths['shank']
        c = leg_proj  # Distance from hip to foot

        # Calculate knee angle
        try:
            cos_knee = (a**2 + b**2 - c**2) / (2 * a * b)
            knee = np.pi - np.arccos(np.clip(cos_knee, -1, 1))
        except:
            knee = 0.0  # Default if calculation fails

        # Calculate hip_pitch (thigh angle)
        try:
            cos_beta = (a**2 + c**2 - b**2) / (2 * a * c)
            beta = np.arccos(np.clip(cos_beta, -1, 1))
            hip_pitch = beta - np.arctan2(z, np.sqrt(x**2 + y**2))
        except:
            hip_pitch = 0.0

        # Simplified ankle angles (in real implementation, these would be calculated based on target orientation)
        ankle_pitch = 0.0
        ankle_roll = 0.0

        joint_angles = [hip_yaw, hip_roll, hip_pitch, knee, ankle_pitch, ankle_roll]

        # Apply joint limits
        joint_angles = self.apply_joint_limits(joint_angles)

        return joint_angles

    def apply_joint_limits(self, joint_angles):
        """Apply joint limits to ensure safe operation"""
        limited_angles = []
        joint_names = ['hip_yaw', 'hip_roll', 'hip_pitch', 'knee', 'ankle_pitch', 'ankle_roll']

        for i, angle in enumerate(joint_angles):
            min_limit, max_limit = self.joint_limits[joint_names[i]]
            limited_angle = np.clip(angle, min_limit, max_limit)
            limited_angles.append(limited_angle)

        return limited_angles


class HumanoidWalkingController:
    def __init__(self):
        self.kinematics = HumanoidKinematics()

        # Walking parameters
        self.step_length = 0.3  # meters
        self.step_width = 0.2   # meters (distance between feet)
        self.step_height = 0.1  # meters (clearance during swing)
        self.step_duration = 1.0  # seconds
        self.zmp_margin = 0.05  # safety margin for ZMP

        # Robot state
        self.left_foot_pos = np.array([0.0, self.step_width/2, 0.0])
        self.right_foot_pos = np.array([0.0, -self.step_width/2, 0.0])
        self.body_pos = np.array([0.0, 0.0, 0.8])  # Body height

    def generate_foot_trajectory(self, start_pos, end_pos, t, phase_duration):
        """
        Generate smooth trajectory for foot movement
        t: current time in phase (0 to 1)
        """
        # Use cubic interpolation for smooth movement
        alpha = 3*t**2 - 2*t**3  # Smooth interpolation factor

        # Horizontal movement (linear)
        pos = start_pos + alpha * (end_pos - start_pos)

        # Vertical movement (parabolic for step height)
        if t < 0.5:
            # Going up
            vertical_factor = 4 * t * (1 - t)  # Parabolic curve
        else:
            # Going down
            vertical_factor = 4 * (1 - t) * t  # Parabolic curve

        pos[2] += self.step_height * vertical_factor

        return pos

    def calculate_zmp(self, foot_positions):
        """Calculate Zero Moment Point based on foot positions"""
        # Simplified ZMP calculation
        # In reality, this would involve CoM dynamics
        support_polygon_center = np.mean(foot_positions, axis=0)
        return support_polygon_center

    def is_stable(self, zmp, foot_positions):
        """Check if robot is in stable configuration"""
        # Calculate support polygon (convex hull of feet)
        if len(foot_positions) >= 2:
            # For two feet, support polygon is the rectangle between them
            min_x = min([pos[0] for pos in foot_positions])
            max_x = max([pos[0] for pos in foot_positions])
            min_y = min([pos[1] for pos in foot_positions])
            max_y = max([pos[1] for pos in foot_positions])

            # Check if ZMP is within support polygon with margin
            return (min_x + self.zmp_margin <= zmp[0] <= max_x - self.zmp_margin and
                    min_y + self.zmp_margin <= zmp[1] <= max_y - self.zmp_margin)

        return False

    def walking_step(self, current_time):
        """Generate walking pattern for current time"""
        # Simple alternating walking pattern
        cycle_time = current_time % (self.step_duration * 2)
        phase = cycle_time / self.step_duration

        if phase < 1:
            # Left foot swing phase, right foot support
            left_target = np.array([self.step_length, self.step_width/2, 0])
            left_pos = self.generate_foot_trajectory(
                self.left_foot_pos, left_target,
                phase, self.step_duration
            )
            right_pos = self.right_foot_pos  # Stationary

            self.left_foot_pos = left_pos
        else:
            # Right foot swing phase, left foot support
            right_target = np.array([self.step_length, -self.step_width/2, 0])
            right_pos = self.generate_foot_trajectory(
                self.right_foot_pos, right_target,
                phase - 1, self.step_duration
            )
            left_pos = self.left_foot_pos  # Stationary

            self.right_foot_pos = right_pos

        # Update body position to follow feet
        avg_foot_pos = (left_pos + right_pos) / 2
        self.body_pos[0] = avg_foot_pos[0]  # Move body forward
        self.body_pos[2] = 0.8  # Maintain height

        return {
            'left_foot': left_pos,
            'right_foot': right_pos,
            'body_pos': self.body_pos,
            'zmp': self.calculate_zmp([left_pos, right_pos])
        }


class HumanoidRobotController(Node):
    def __init__(self):
        super().__init__('humanoid_robot_controller')

        # Publishers
        self.joint_pub = self.create_publisher(JointState, '/joint_commands', 10)

        # Initialize kinematics and walking controller
        self.kinematics = HumanoidKinematics()
        self.walking_controller = HumanoidWalkingController()

        # Timer for control loop
        self.control_timer = self.create_timer(0.05, self.control_loop)  # 20 Hz

        # Robot state
        self.current_time = 0.0
        self.joint_names = [
            'left_hip_yaw', 'left_hip_roll', 'left_hip_pitch',
            'left_knee', 'left_ankle_pitch', 'left_ankle_roll',
            'right_hip_yaw', 'right_hip_roll', 'right_hip_pitch',
            'right_knee', 'right_ankle_pitch', 'right_ankle_roll'
        ]

        self.get_logger().info('Humanoid Robot Controller initialized')

    def control_loop(self):
        """Main control loop for humanoid robot"""
        # Update time
        self.current_time += 0.05

        # Generate walking pattern
        walking_pattern = self.walking_controller.walking_step(self.current_time)

        # Calculate joint angles for left foot
        left_foot_pos = walking_pattern['left_foot']
        left_joint_angles = self.kinematics.inverse_kinematics(left_foot_pos)

        # Calculate joint angles for right foot
        right_foot_pos = walking_pattern['right_foot']
        right_joint_angles = self.kinematics.inverse_kinematics(right_foot_pos)

        # Combine joint angles
        all_joint_angles = left_joint_angles + right_joint_angles

        # Publish joint commands
        self.publish_joint_commands(all_joint_angles)

        # Log position for debugging
        if int(self.current_time) % 5 == 0:  # Log every 5 seconds
            self.get_logger().info(
                f'Walking at t={self.current_time:.1f}s, '
                f'Left foot: {left_foot_pos}, '
                f'Right foot: {right_foot_pos}'
            )

    def publish_joint_commands(self, joint_angles):
        """Publish joint angle commands to robot"""
        msg = JointState()
        msg.header = Header()
        msg.header.stamp = self.get_clock().now().to_msg()
        msg.header.frame_id = 'base_link'

        msg.name = self.joint_names
        msg.position = [float(angle) for angle in joint_angles]

        self.joint_pub.publish(msg)


def main(args=None):
    rclpy.init(args=args)

    controller = HumanoidRobotController()

    try:
        rclpy.spin(controller)
    except KeyboardInterrupt:
        pass
    finally:
        controller.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
```

```python
# Example: Advanced humanoid balance and locomotion control
import numpy as np
import matplotlib.pyplot as plt
from scipy import signal
import control  # python-control package for system dynamics


class AdvancedHumanoidController:
    def __init__(self):
        # Robot parameters
        self.mass = 60  # kg
        self.height = 1.6  # meters
        self.com_height = 0.9  # Center of mass height
        self.gravity = 9.81

        # Walking parameters
        self.step_length = 0.3
        self.step_width = 0.2
        self.walk_speed = 0.5  # m/s

        # Initialize state
        self.com_pos = np.array([0.0, 0.0, self.com_height])
        self.com_vel = np.array([0.0, 0.0, 0.0])
        self.com_acc = np.array([0.0, 0.0, 0.0])

        # Foot positions (starting configuration)
        self.left_foot = np.array([0.0, self.step_width/2, 0.0])
        self.right_foot = np.array([0.0, -self.step_width/2, 0.0])

        # Support polygon vertices
        self.support_polygon = []

    def linear_inverted_pendulum_model(self, dt=0.01):
        """
        Linear Inverted Pendulum Model for humanoid balance
        dx/dt = A*x + B*u
        y = C*x
        """
        # System matrices for LIPM
        omega = np.sqrt(self.gravity / self.com_height)

        A = np.array([
            [0, 1],
            [omega**2, 0]
        ])

        B = np.array([
            [0],
            [-omega**2]
        ])

        C = np.array([[1, 0]])

        return A, B, C, omega

    def calculate_capture_point(self, com_pos, com_vel):
        """Calculate capture point for balance control"""
        omega = np.sqrt(self.gravity / self.com_height)
        capture_point = com_pos + com_vel / omega
        return capture_point

    def balance_control(self, target_com_pos, target_com_vel, dt=0.01):
        """Implement balance control using LIPM"""
        A, B, C, omega = self.linear_inverted_pendulum_model(dt)

        # Current state vector [com_pos, com_vel]
        state = np.array([self.com_pos[0], self.com_vel[0]])

        # Error in state
        state_error = np.array([
            target_com_pos[0] - self.com_pos[0],
            target_com_vel[0] - self.com_vel[0]
        ])

        # Simple PD control for state feedback
        Kp = omega**2
        Kd = 2 * omega  # Critical damping

        # Calculate control input (ZMP position)
        zmp_command = self.com_pos[0] - (Kp * state_error[0] + Kd * state_error[1]) / omega**2

        return zmp_command

    def generate_com_trajectory(self, start_pos, end_pos, duration, dt=0.01):
        """Generate smooth CoM trajectory using quintic polynomial"""
        t = np.arange(0, duration, dt)

        # Quintic polynomial coefficients for smooth trajectory
        # Ensure zero velocity and acceleration at start/end
        coeffs = [
            start_pos,  # Position at t=0
            0,          # Velocity at t=0
            0,          # Acceleration at t=0
            0,          # Jerk at t=0
            0,          # Snap at t=0
            (end_pos - start_pos) * 6 / duration**5  # Fifth derivative
        ]

        # Generate trajectory
        trajectory = []
        for ti in t:
            pos = (coeffs[0] +
                   coeffs[1] * ti +
                   coeffs[2] * ti**2 / 2 +
                   coeffs[3] * ti**3 / 6 +
                   coeffs[4] * ti**4 / 24 +
                   coeffs[5] * ti**5 / 120)
            trajectory.append(pos)

        return np.array(trajectory)

    def foot_placement_strategy(self, current_time):
        """Implement foot placement based on capture point"""
        # Calculate current capture point
        capture_point = self.calculate_capture_point(
            self.com_pos[:2],
            self.com_vel[:2]
        )

        # Determine which foot should move based on time
        step_time = self.step_length / self.walk_speed
        cycle_time = current_time % (2 * step_time)

        if cycle_time < step_time:
            # Left foot should move
            support_foot = self.right_foot
            swing_foot_target = np.array([
                self.left_foot[0] + self.step_length,
                -self.step_width/2 if self.left_foot[1] > 0 else self.step_width/2,
                0.0
            ])
        else:
            # Right foot should move
            support_foot = self.left_foot
            swing_foot_target = np.array([
                self.right_foot[0] + self.step_length,
                -self.step_width/2 if self.right_foot[1] > 0 else self.step_width/2,
                0.0
            ])

        # Adjust swing foot target to move toward capture point
        # This helps maintain balance during walking
        adjustment_factor = 0.7  # How much to correct toward capture point
        capture_adjustment = (capture_point[:2] - support_foot[:2]) * adjustment_factor
        swing_foot_target[:2] = support_foot[:2] + capture_adjustment

        return support_foot, swing_foot_target

    def update_robot_state(self, dt=0.01):
        """Update robot dynamics based on control inputs"""
        # Calculate net forces and torques
        # For simplicity, assume balance control maintains CoM above support polygon
        support_polygon_center = (self.left_foot + self.right_foot) / 2
        com_error = self.com_pos[:2] - support_polygon_center[:2]

        # Simple proportional control to maintain CoM over support polygon
        kp_com = 10.0
        force_feedback = -kp_com * com_error

        # Update CoM dynamics
        self.com_acc[:2] = force_feedback / self.mass
        self.com_vel[:2] += self.com_acc[:2] * dt
        self.com_pos[:2] += self.com_vel[:2] * dt

        # Keep CoM at desired height
        self.com_pos[2] = self.com_height

    def walking_simulation(self, duration=10.0, dt=0.01):
        """Run complete walking simulation"""
        time_steps = int(duration / dt)
        simulation_data = {
            'time': [],
            'com_pos_x': [],
            'com_pos_y': [],
            'com_vel_x': [],
            'com_vel_y': [],
            'left_foot_x': [],
            'left_foot_y': [],
            'right_foot_x': [],
            'right_foot_y': [],
            'zmp_x': [],
            'zmp_y': []
        }

        current_time = 0.0

        for i in range(time_steps):
            # Calculate foot placement
            support_foot, swing_foot_target = self.foot_placement_strategy(current_time)

            # Simple foot movement - linear interpolation for swing foot
            if i % int(0.5/dt) == 0:  # Update foot positions periodically
                if current_time % (2 * self.step_length / self.walk_speed) < self.step_length / self.walk_speed:
                    # Left foot is swing foot
                    self.left_foot = swing_foot_target
                else:
                    # Right foot is swing foot
                    self.right_foot = swing_foot_target

            # Calculate ZMP (simplified as CoM projection)
            zmp = self.com_pos[:2]

            # Update robot dynamics
            self.update_robot_state(dt)

            # Store simulation data
            simulation_data['time'].append(current_time)
            simulation_data['com_pos_x'].append(self.com_pos[0])
            simulation_data['com_pos_y'].append(self.com_pos[1])
            simulation_data['com_vel_x'].append(self.com_vel[0])
            simulation_data['com_vel_y'].append(self.com_vel[1])
            simulation_data['left_foot_x'].append(self.left_foot[0])
            simulation_data['left_foot_y'].append(self.left_foot[1])
            simulation_data['right_foot_x'].append(self.right_foot[0])
            simulation_data['right_foot_y'].append(self.right_foot[1])
            simulation_data['zmp_x'].append(zmp[0])
            simulation_data['zmp_y'].append(zmp[1])

            current_time += dt

        return simulation_data

    def plot_walking_pattern(self, simulation_data):
        """Plot walking pattern and balance metrics"""
        fig, axes = plt.subplots(2, 2, figsize=(12, 10))

        # Plot CoM trajectory
        axes[0, 0].plot(simulation_data['com_pos_x'], simulation_data['com_pos_y'], 'b-', label='CoM Trajectory')
        axes[0, 0].plot(simulation_data['left_foot_x'], simulation_data['left_foot_y'], 'ro', label='Left Foot', markersize=4)
        axes[0, 0].plot(simulation_data['right_foot_x'], simulation_data['right_foot_y'], 'go', label='Right Foot', markersize=4)
        axes[0, 0].plot(simulation_data['zmp_x'], simulation_data['zmp_y'], 'k--', label='ZMP', alpha=0.5)
        axes[0, 0].set_xlabel('X Position (m)')
        axes[0, 0].set_ylabel('Y Position (m)')
        axes[0, 0].set_title('Walking Pattern and Balance')
        axes[0, 0].legend()
        axes[0, 0].grid(True)

        # Plot CoM X vs time
        axes[0, 1].plot(simulation_data['time'], simulation_data['com_pos_x'], 'b-', label='CoM X')
        axes[0, 1].plot(simulation_data['time'], simulation_data['zmp_x'], 'r--', label='ZMP X', alpha=0.7)
        axes[0, 1].set_xlabel('Time (s)')
        axes[0, 1].set_ylabel('Position (m)')
        axes[0, 1].set_title('CoM and ZMP in X Direction')
        axes[0, 1].legend()
        axes[0, 1].grid(True)

        # Plot CoM Y vs time
        axes[1, 0].plot(simulation_data['time'], simulation_data['com_pos_y'], 'b-', label='CoM Y')
        axes[1, 0].plot(simulation_data['time'], simulation_data['zmp_y'], 'r--', label='ZMP Y', alpha=0.7)
        axes[1, 0].set_xlabel('Time (s)')
        axes[1, 0].set_ylabel('Position (m)')
        axes[1, 0].set_title('CoM and ZMP in Y Direction')
        axes[1, 0].legend()
        axes[1, 0].grid(True)

        # Plot velocities
        axes[1, 1].plot(simulation_data['time'], simulation_data['com_vel_x'], 'b-', label='CoM Vel X')
        axes[1, 1].plot(simulation_data['time'], simulation_data['com_vel_y'], 'r-', label='CoM Vel Y')
        axes[1, 1].set_xlabel('Time (s)')
        axes[1, 1].set_ylabel('Velocity (m/s)')
        axes[1, 1].set_title('CoM Velocities')
        axes[1, 1].legend()
        axes[1, 1].grid(True)

        plt.tight_layout()
        plt.show()


def main():
    print("Advanced Humanoid Locomotion Control Example")
    print("=" * 50)

    # Initialize controller
    controller = AdvancedHumanoidController()

    # Run walking simulation
    print("Running walking simulation...")
    simulation_data = controller.walking_simulation(duration=10.0, dt=0.01)

    print(f"Simulation completed. Final CoM position: ({simulation_data['com_pos_x'][-1]:.2f}, {simulation_data['com_pos_y'][-1]:.2f})")

    # Plot results
    try:
        controller.plot_walking_pattern(simulation_data)
    except ImportError:
        print("Matplotlib not available for plotting")

    print("\nSimulation metrics:")
    print(f"Total distance walked in X: {simulation_data['com_pos_x'][-1]:.2f} m")
    print(f"Average CoM Y deviation: {np.std(simulation_data['com_pos_y']):.3f} m")
    print(f"Max CoM Y deviation: {np.max(np.abs(simulation_data['com_pos_y'])):.3f} m")


if __name__ == "__main__":
    main()
```