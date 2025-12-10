// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Module 1: Physical AI Foundations',
      items: [
        'physical-ai-foundations/introduction-to-physical-ai',
        'physical-ai-foundations/sensors-and-perception',
        'physical-ai-foundations/robot-movement-and-locomotion'
      ],
    },
    {
      type: 'category',
      label: 'Module 2: ROS2: Robot Nervous System',
      items: [
        'ros2-robot-nervous-system/introduction-to-ros2',
        'ros2-robot-nervous-system/nodes-topics-services',
        'ros2-robot-nervous-system/ros2-packages-and-workspaces'
      ],
    },
    {
      type: 'category',
      label: 'Module 3: Digital Twin Simulation',
      items: [
        'digital-twin-simulation/introduction-to-digital-twins',
        'digital-twin-simulation/gazebo-simulation',
        'digital-twin-simulation/unity-robotics-simulation'
      ],
    },
    {
      type: 'category',
      label: 'Module 4: NVIDIA Isaac Robotics',
      items: [
        'nvidia-isaac-robotics/introduction-to-nvidia-isaac',
        'nvidia-isaac-robotics/isaac-sim',
        'nvidia-isaac-robotics/isaac-ros'
      ],
    },
    {
      type: 'category',
      label: 'Module 5: VLA Robots',
      items: [
        'vla-robots/introduction-to-vla-robots',
        'vla-robots/vision-language-integration',
        'vla-robots/action-generation-and-execution'
      ],
    },
    {
      type: 'category',
      label: 'Module 6: Build Your Own Humanoid',
      items: [
        'build-your-own-humanoid/humanoid-robot-design-principles',
        'build-your-own-humanoid/humanoid-control-systems',
        'build-your-own-humanoid/conceptual-humanoid-assembly'
      ],
    },
  ],
};

export default sidebars;