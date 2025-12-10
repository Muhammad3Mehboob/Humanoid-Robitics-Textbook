---
sidebar_position: 2
---

# ROS2 Nodes, Topics, and Services

This chapter explores the core communication mechanisms in ROS2: nodes, topics, and services that enable different parts of a robot system to interact.

## Learning Objectives

By the end of this chapter, you will:
- Understand ROS2 nodes and their lifecycle
- Learn about topics and the publish/subscribe pattern
- Explore services and the request/response pattern
- Recognize how these components work together

## ROS2 Nodes

Nodes are the fundamental building blocks of a ROS2 system:

### What is a Node?
- A process that performs computation
- The basic unit of executable code in ROS2
- Communicates with other nodes through messages

### Node Characteristics
- Each node has a unique name within a ROS domain
- Nodes can be written in different programming languages
- Nodes can be started and stopped independently
- Nodes can be distributed across multiple machines

### Node Lifecycle
ROS2 nodes have a well-defined lifecycle:
- **Unconfigured**: Initial state
- **Inactive**: Configured but not active
- **Active**: Running and processing data
- **Finalized**: Shutting down

## Topics and Publish/Subscribe Pattern

Topics enable asynchronous communication between nodes:

### How Topics Work
- Publishers send messages to topics
- Subscribers receive messages from topics
- Multiple publishers and subscribers can use the same topic
- Communication is asynchronous and decoupled

### Quality of Service (QoS)
Topics support various QoS settings:
- **Reliability**: Best effort or reliable delivery
- **Durability**: Volatile or transient local
- **History**: Keep all or keep last N messages
- **Deadline**: Maximum time between messages

### Common Topic Uses
- Sensor data publishing (camera images, LiDAR scans)
- Robot state information (joint positions, odometry)
- Command streams (velocity commands, actuator positions)

## Services and Request/Response Pattern

Services provide synchronous communication:

### How Services Work
- Client sends a request to a service
- Server processes the request and sends a response
- Communication is synchronous and blocking
- One client request corresponds to one response

### Service Characteristics
- Request/response pattern
- Synchronous communication
- Request must be processed completely before response
- Suitable for actions with clear start and end

### Common Service Uses
- Action triggering (start/stop operations)
- Configuration changes
- Data retrieval (get robot parameters)
- Calibration procedures

## Actions

Actions provide goal-oriented communication:

### Action Components
- **Goal**: Request to perform an action
- **Feedback**: Progress updates during execution
- **Result**: Final outcome of the action

### When to Use Actions
- Long-running operations
- Operations that provide feedback during execution
- Operations that can be preempted or canceled