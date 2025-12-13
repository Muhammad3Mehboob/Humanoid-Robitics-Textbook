---
title: Gazebo and Unity Simulation Environments
description: Deep dive into Gazebo Classic, Gazebo Garden, and Unity for robotics simulation
---

# Gazebo and Unity Simulation Environments

## Learning Objectives

By the end of this chapter, students will be able to:
- Compare and contrast Gazebo Classic and Gazebo Garden
- Implement advanced Gazebo plugins for custom robot functionality
- Integrate Unity with ROS 2 for high-fidelity graphics simulation
- Understand the strengths and limitations of each simulation environment
- Choose the appropriate simulation environment for specific robotics applications

## Theory

Gazebo and Unity represent two major approaches to robotics simulation, each with distinct advantages and use cases. Gazebo focuses on physics accuracy and integration with the ROS ecosystem, while Unity excels in high-fidelity graphics and game engine capabilities.

### Gazebo Evolution: Classic vs Garden

Gazebo has evolved significantly over the years, with two major branches currently available:

#### Gazebo Classic
- Based on the Open Source Robotics Simulator (OSRF) framework
- Uses OGRE for rendering and ODE/Bullet for physics
- Strong ROS/ROS 2 integration through gazebo_ros_pkgs
- Plugin architecture for custom functionality
- Well-established with extensive documentation and community

#### Gazebo Garden
- Modern, modular architecture using Ignition libraries
- Improved performance and maintainability
- Better support for modern graphics APIs
- More flexible plugin system
- Focus on cloud simulation and distributed computing

### Unity Robotics Simulation

Unity provides a different approach to robotics simulation with its game engine capabilities:

- **High-fidelity graphics**: Photorealistic rendering for computer vision tasks
- **Physics engine**: Built-in physics simulation with good performance
- **Asset ecosystem**: Extensive library of 3D models and environments
- **Scripting**: C# scripting for custom behaviors
- **ROS integration**: Unity Robotics package for ROS/ROS 2 communication

### Simulation Fidelity and Transfer Learning

One of the key challenges in robotics simulation is the "reality gap" - the difference between simulation and real-world performance. Techniques to address this include:

- **Domain Randomization**: Varying simulation parameters to improve generalization
- **System Identification**: Accurately modeling real-world robot dynamics
- **Sim-to-Real Transfer**: Techniques to bridge the gap between simulation and reality

## Examples

### Example 1: Gazebo Plugin for Custom Sensor

```cpp
#include <gazebo/gazebo.hh>
#include <gazebo/sensors/sensors.hh>
#include <gazebo/physics/physics.hh>
#include <ros/ros.h>
#include <sensor_msgs/MagneticField.h>

namespace gazebo
{
  class MagneticFieldPlugin : public SensorPlugin
  {
    public: void Load(sensors::SensorPtr _sensor, sdf::ElementPtr /*_sdf*/)
    {
      // Get the magnetic field sensor
      this->magSensor = std::dynamic_pointer_cast<sensors::MagnetometerSensor>(_sensor);
      if (!this->magSensor)
      {
        gzerr << "MagneticFieldPlugin requires a magnetometer sensor.\n";
        return;
      }

      // Initialize ROS
      if (!ros::isInitialized())
      {
        int argc = 0;
        char** argv = NULL;
        ros::init(argc, argv, "gazebo_client", ros::init_options::NoSigintHandler);
      }

      this->rosNode.reset(new ros::NodeHandle("gazebo_client"));

      // Create publisher for magnetic field data
      this->pub = this->rosNode->advertise<sensor_msgs::MagneticField>(
          "/magnetic_field", 1);

      // Connect to sensor update event
      this->updateConnection = this->magSensor->ConnectUpdated(
          std::bind(&MagneticFieldPlugin::OnUpdate, this));

      // Make sure the sensor is active
      this->magSensor->SetActive(true);
    }

    public: void OnUpdate()
    {
      // Get magnetic field data from sensor
      ignition::math::Vector3d field = this->magSensor->MagneticField();

      // Create ROS message
      sensor_msgs::MagneticField msg;
      msg.header.stamp = ros::Time::now();
      msg.header.frame_id = "magnetic_field_frame";
      msg.magnetic_field.x = field.X();
      msg.magnetic_field.y = field.Y();
      msg.magnetic_field.z = field.Z();

      // Publish the message
      this->pub.publish(msg);
    }

    private: std::shared_ptr<sensors::MagnetometerSensor> magSensor;
    private: ros::NodeHandlePtr rosNode;
    private: ros::Publisher pub;
    private: event::ConnectionPtr updateConnection;
  };

  GZ_REGISTER_SENSOR_PLUGIN(MagneticFieldPlugin)
}
```

### Example 2: Unity ROS Connection

```csharp
using UnityEngine;
using Unity.Robotics.ROSTCPConnector;
using RosMessageTypes.Sensor;
using RosMessageTypes.Geometry;

public class UnityCameraSensor : MonoBehaviour
{
    ROSConnection ros;
    string cameraTopic = "/unity_camera/image_raw";

    public Camera unityCamera;
    public int imageWidth = 640;
    public int imageHeight = 480;

    RenderTexture renderTexture;
    Texture2D texture2D;

    void Start()
    {
        ros = ROSConnection.instance;

        // Create render texture for camera
        renderTexture = new RenderTexture(imageWidth, imageHeight, 24);
        texture2D = new Texture2D(imageWidth, imageHeight, TextureFormat.RGB24, false);

        if (unityCamera != null)
        {
            unityCamera.targetTexture = renderTexture;
        }

        // Start coroutine to publish images
        StartCoroutine(PublishCameraImages());
    }

    System.Collections.IEnumerator PublishCameraImages()
    {
        while (true)
        {
            // Capture image from camera
            RenderTexture.active = renderTexture;
            texture2D.ReadPixels(new Rect(0, 0, imageWidth, imageHeight), 0, 0);
            texture2D.Apply();

            // Convert to byte array
            byte[] imageBytes = texture2D.EncodeToJPG();

            // Create ROS image message
            var imageMsg = new ImageMsg
            {
                header = new std_msgs.HeaderMsg
                {
                    stamp = new builtin_interfaces.TimeMsg { sec = (int)Time.time, nanosec = 0 },
                    frame_id = "unity_camera_optical_frame"
                },
                height = (uint)imageHeight,
                width = (uint)imageWidth,
                encoding = "rgb8",
                is_bigendian = 0,
                step = (uint)(imageWidth * 3),
                data = imageBytes
            };

            // Publish the image
            ros.Publish(cameraTopic, imageMsg);

            yield return new WaitForSeconds(1.0f / 30.0f); // 30 FPS
        }
    }
}
```

## Code Samples

### Advanced Gazebo World with Custom Plugins

```xml
<?xml version="1.0" ?>
<sdf version="1.7">
  <world name="advanced_world">
    <!-- Physics engine configuration -->
    <physics type="ode">
      <max_step_size>0.001</max_step_size>
      <real_time_factor>1.0</real_time_factor>
      <real_time_update_rate>1000</real_time_update_rate>
    </physics>

    <!-- Include ground plane -->
    <include>
      <uri>model://ground_plane</uri>
    </include>

    <!-- Include sun -->
    <include>
      <uri>model://sun</uri>
    </include>

    <!-- Custom model with plugins -->
    <model name="sensor_robot">
      <pose>0 0 0.5 0 0 0</pose>

      <!-- Robot link -->
      <link name="chassis">
        <pose>0 0 0.1 0 0 0</pose>
        <collision name="collision">
          <geometry>
            <box><size>0.5 0.3 0.2</size></box>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <box><size>0.5 0.3 0.2</size></box>
          </geometry>
          <material>
            <ambient>0.8 0.8 0.8 1</ambient>
            <diffuse>0.8 0.8 0.8 1</diffuse>
          </material>
        </visual>
        <inertial>
          <mass>5.0</mass>
          <inertia>
            <ixx>0.1</ixx>
            <ixy>0</ixy>
            <ixz>0</ixz>
            <iyy>0.2</iyy>
            <iyz>0</iyz>
            <izz>0.15</izz>
          </inertia>
        </inertial>
      </link>

      <!-- LIDAR sensor -->
      <sensor name="lidar" type="ray">
        <pose>0.2 0 0.1 0 0 0</pose>
        <ray>
          <scan>
            <horizontal>
              <samples>360</samples>
              <resolution>1</resolution>
              <min_angle>-3.14159</min_angle>
              <max_angle>3.14159</max_angle>
            </horizontal>
          </scan>
          <range>
            <min>0.1</min>
            <max>30.0</max>
            <resolution>0.01</resolution>
          </range>
        </ray>
        <plugin name="ray_plugin" filename="libgazebo_ros_ray_sensor.so">
          <ros>
            <namespace>/sensor_robot</namespace>
            <remapping>~/out:=scan</remapping>
          </ros>
          <output_type>sensor_msgs/LaserScan</output_type>
        </plugin>
      </sensor>

      <!-- Camera sensor -->
      <sensor name="camera" type="camera">
        <pose>0.25 0 0.15 0 0 0</pose>
        <camera name="head">
          <horizontal_fov>1.047</horizontal_fov>
          <image>
            <width>640</width>
            <height>480</height>
            <format>R8G8B8</format>
          </image>
          <clip>
            <near>0.1</near>
            <far>100</far>
          </clip>
        </camera>
        <plugin name="camera_plugin" filename="libgazebo_ros_camera.so">
          <ros>
            <namespace>/sensor_robot</namespace>
            <remapping>image_raw:=camera/image_raw</remapping>
            <remapping>camera_info:=camera/camera_info</remapping>
          </ros>
        </plugin>
      </sensor>
    </model>

    <!-- Custom plugin for world control -->
    <plugin name="world_control" filename="libgazebo_ros_init.so">
      <ros>
        <namespace>/gazebo</namespace>
      </ros>
    </plugin>
  </world>
</sdf>
```

### Unity Simulation Manager Script

```csharp
using UnityEngine;
using Unity.Robotics.ROSTCPConnector;
using RosMessageTypes.Std;
using System.Collections;
using System.Collections.Generic;

public class UnitySimulationManager : MonoBehaviour
{
    [Header("Simulation Configuration")]
    public float simulationTimeScale = 1.0f;
    public bool enablePhysics = true;

    [Header("Robot Configuration")]
    public List<GameObject> robots;
    public List<string> robotNames;

    private ROSConnection ros;
    private bool isPaused = false;

    void Start()
    {
        ros = ROSConnection.instance;

        // Subscribe to simulation control commands
        ros.Subscribe<std_msgs.StringMsg>("/simulation/control", SimulationControlCallback);

        // Initialize robots
        InitializeRobots();
    }

    void Update()
    {
        // Apply simulation time scale
        Time.timeScale = simulationTimeScale;

        // Enable/disable physics based on settings
        Physics.autoSimulation = enablePhysics;
    }

    void SimulationControlCallback(std_msgs.StringMsg cmd)
    {
        switch (cmd.data)
        {
            case "pause":
                Time.timeScale = 0f;
                isPaused = true;
                Debug.Log("Simulation paused");
                break;

            case "resume":
                Time.timeScale = simulationTimeScale;
                isPaused = false;
                Debug.Log("Simulation resumed");
                break;

            case "reset":
                ResetSimulation();
                break;

            case "speed_up":
                simulationTimeScale = Mathf.Min(simulationTimeScale * 1.5f, 10.0f);
                Time.timeScale = simulationTimeScale;
                break;

            case "slow_down":
                simulationTimeScale = Mathf.Max(simulationTimeScale / 1.5f, 0.1f);
                Time.timeScale = simulationTimeScale;
                break;
        }
    }

    void InitializeRobots()
    {
        for (int i = 0; i < robots.Count; i++)
        {
            if (robots[i] != null)
            {
                // Add ROS communication components to each robot
                var rosConnector = robots[i].AddComponent<Unity.Robotics.ROSTCPConnector.ROSGeometryPublisher>();
                // Configure robot-specific ROS topics
            }
        }
    }

    void ResetSimulation()
    {
        // Reset all robot positions
        foreach (GameObject robot in robots)
        {
            if (robot != null)
            {
                robot.transform.position = Vector3.zero;
                robot.transform.rotation = Quaternion.identity;
            }
        }

        // Reset physics
        Physics.SyncTransforms();

        Debug.Log("Simulation reset");
    }

    void OnApplicationQuit()
    {
        // Clean up ROS connections
        if (ros != null)
        {
            ros.Dispose();
        }
    }
}
```

## Hands-on Lab

### Lab Exercise: Advanced Simulation Integration

In this lab, you will create an advanced simulation environment that integrates multiple sensors and demonstrates the capabilities of both Gazebo and Unity.

#### Setup Requirements
- Computer with ROS 2 installed
- Gazebo Garden or Gazebo Classic installed
- Unity Hub with Unity 2021.3 LTS or later
- Unity Robotics package installed in Unity

#### Steps
1. Create a complex robot model with multiple sensors in Gazebo:
   - Differential drive base
   - RGB-D camera
   - 2D LIDAR
   - IMU
   - Custom plugin for additional sensor

2. Create a detailed simulation world in Gazebo:
   - Multiple rooms with different textures
   - Dynamic obstacles
   - Moving platforms
   - Different lighting conditions

3. Set up a Unity simulation environment with:
   - Same robot model
   - Photorealistic rendering
   - Same sensors but with visual enhancement
   - Day/night cycle simulation

4. Implement ROS 2 nodes that work in both simulation environments:
   - Navigation stack
   - SLAM algorithm
   - Object detection
   - Path planning

5. Compare the performance of your algorithms in both environments:
   - Execution time
   - Accuracy of sensor data
   - Visual quality
   - Physics realism

6. Document the differences and similarities between the two simulation approaches.

#### Expected Outcome

Students should have working simulation environments in both Gazebo and Unity with the same robot model and sensors. They should understand the trade-offs between physics-focused and graphics-focused simulation and be able to choose the appropriate environment for different applications.

## Assignments

### Assignment 1: Simulation Environment Selection Matrix

Create a comprehensive selection matrix for choosing between Gazebo, Unity, and other simulation environments based on specific robotics applications. Consider factors such as:
- Type of robot (ground, aerial, aquatic, humanoid)
- Sensors required (camera, LIDAR, IMU, force/torque, etc.)
- Application domain (navigation, manipulation, human-robot interaction)
- Performance requirements (real-time, high-fidelity, etc.)
- Integration needs (with existing ROS/ROS 2 systems)
- Development team expertise
- Budget and licensing considerations

### Assignment 2: Advanced Simulation Challenge

Design and implement a complex multi-robot simulation scenario that includes:
- At least 3 different robot types with different capabilities
- Dynamic environment with moving obstacles
- Multi-modal sensing (vision, LIDAR, touch, etc.)
- Communication between robots
- Centralized or distributed task allocation
- Performance metrics collection
- Comparison between different simulation environments
- Document the challenges and solutions encountered

## Quiz

### Multiple Choice Questions

1. What is the main difference between Gazebo Classic and Gazebo Garden?
   - A) Garden has better graphics
   - B) Garden has a more modular architecture with improved maintainability
   - C) Classic has more sensors
   - D) There is no difference

2. Which Unity component is used to connect to ROS?
   - A) ROSConnector
   - B) UnityRobotics
   - C) ROSConnection
   - D) UnityROS

3. What is domain randomization used for in simulation?
   - A) To make games more interesting
   - B) To improve transfer learning from simulation to reality
   - C) To randomize robot behavior
   - D) To create random maps

4. Which physics engine does Gazebo Classic primarily use?
   - A) NVIDIA PhysX
   - B) Unity Physics
   - C) ODE or Bullet
   - D) Havok

5. What is the "reality gap" in robotics simulation?
   - A) A physical gap in the simulation
   - B) The difference between simulation and real-world performance
   - C) A gap in the robot's hardware
   - D) A gap in the code

## Glossary

- **Gazebo Classic**: The traditional Gazebo simulator based on OGRE rendering and ODE/Bullet physics.
- **Gazebo Garden**: The modern, modular version of Gazebo with improved architecture and maintainability.
- **Unity Robotics**: Unity's integration package for connecting Unity simulations with ROS/ROS 2.
- **Domain Randomization**: A technique to improve sim-to-real transfer by varying simulation parameters.
- **Reality Gap**: The difference between simulation and real-world performance that can affect robot behavior.
- **Sim-to-Real Transfer**: Techniques to bridge the gap between simulation and real-world robot performance.

## References

1. Koenig, N., & Howard, A. (2004). Design and use paradigms for Gazebo, an open-source multi-robot simulator. IEEE/RSJ International Conference on Intelligent Robots and Systems.
2. Unity Technologies. (2023). Unity Robotics Package Documentation. Unity Technologies.
3. Coumans, E., & Bai, Y. (2016). Mujoco: A physics engine for model-based control. arXiv preprint arXiv:1612.00402.
4. Tedrake, R. (2023). Underactuated Robotics: Algorithms for Walking, Running, Swimming, Flying, and Manipulation. MIT Press.
5. Open Robotics. (2023). Gazebo Documentation. https://gazebosim.org/