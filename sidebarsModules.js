// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  modulesSidebar: [
    {
      type: 'category',
      label: 'Module 1 – ROS 2 (Robot Nervous System)',
      items: [
        'module-1-ros2/week-3-overview',
        'module-1-ros2/ros-basics',
        'module-1-ros2/ros-actions-sensors',
      ],
    },
    {
      type: 'category',
      label: 'Module 2 – Gazebo + Unity (Digital Twin)',
      items: [
        'module-2-gazebo-unity/gazebo-simulation',
        'module-2-gazebo-unity/unity-robotics-pipeline',
      ],
    },
    {
      type: 'category',
      label: 'Module 3 – NVIDIA Isaac (AI-Robot Brain)',
      items: [
        'module-3-nvidia-isaac/nvidia-isaac-basics',
        'module-3-nvidia-isaac/isaac-perception-sim2real',
        'module-3-nvidia-isaac/isaac-advanced-topics',
      ],
    },
    {
      type: 'category',
      label: 'Module 4 – Vision-Language-Action + Humanoid Robotics',
      items: [
        'module-4-vision-language-action/vision-language-action',
        'module-4-vision-language-action/humanoid-kinematics-locomotion',
        'module-4-vision-language-action/capstone-project',
      ],
    },
  ],
};

module.exports = sidebars;