package com.zzh.superlingfans.runtime;

import androidx.annotation.NonNull;

import java.util.ArrayDeque;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.TimeUnit;

/** 单业务线程的分级任务调度器；延时线程只负责重新入队，所有 ADB 工作严格串行。 */
public final class RuntimeWorkScheduler {
    public enum Priority { USER, STATE_CALLBACK, GUARDIAN }

    private final Object lock = new Object();
    private final ArrayDeque<Runnable> userQueue = new ArrayDeque<>();
    private final ArrayDeque<Runnable> callbackQueue = new ArrayDeque<>();
    private final ArrayDeque<Runnable> guardianQueue = new ArrayDeque<>();
    private final ScheduledExecutorService delayExecutor;
    private final Thread worker;
    private boolean shutdown;
    private Priority runningPriority;

    public RuntimeWorkScheduler() {
        delayExecutor = Executors.newSingleThreadScheduledExecutor(runnable -> daemonThread(
                runnable, "superlingfans-runtime-delay"));
        worker = daemonThread(this::workLoop, "superlingfans-runtime");
        worker.start();
    }

    public void execute(@NonNull Priority priority, @NonNull Runnable task) {
        synchronized (lock) {
            if (shutdown) throw new IllegalStateException("scheduler is shut down");
            queue(priority).addLast(task);
            lock.notifyAll();
        }
    }

    @NonNull
    public ScheduledFuture<?> schedule(@NonNull Priority priority, @NonNull Runnable task,
                                       long delayMillis) {
        Runnable submitted = task;
        return delayExecutor.schedule(() -> execute(priority, submitted),
                Math.max(0L, delayMillis), TimeUnit.MILLISECONDS);
    }

    public boolean hasPendingUserWork() {
        synchronized (lock) {
            return runningPriority == Priority.USER || !userQueue.isEmpty();
        }
    }

    public boolean hasPendingForegroundWork() {
        synchronized (lock) {
            return runningPriority == Priority.USER || runningPriority == Priority.STATE_CALLBACK
                    || !userQueue.isEmpty() || !callbackQueue.isEmpty();
        }
    }

    /** 等待此前已开始的任务退出；用户级屏障会越过仍在队列中的守护任务。 */
    public boolean awaitUserBarrier(long timeoutMillis) {
        if (Thread.currentThread() == worker) return true;
        CountDownLatch reached = new CountDownLatch(1);
        try {
            execute(Priority.USER, reached::countDown);
            return reached.await(Math.max(1L, timeoutMillis), TimeUnit.MILLISECONDS);
        } catch (InterruptedException error) {
            Thread.currentThread().interrupt();
            return false;
        } catch (RuntimeException error) {
            return false;
        }
    }

    void shutdownForTest() {
        synchronized (lock) {
            shutdown = true;
            lock.notifyAll();
        }
        delayExecutor.shutdownNow();
        worker.interrupt();
    }

    private void workLoop() {
        while (true) {
            Runnable task;
            synchronized (lock) {
                while (!shutdown && allQueuesEmpty()) {
                    try {
                        lock.wait();
                    } catch (InterruptedException ignored) {
                        if (shutdown) return;
                    }
                }
                if (shutdown) return;
                task = nextTask();
            }
            try {
                task.run();
            } catch (Throwable ignored) {
                // 各提交方负责记录业务异常，调度线程必须继续服务后续任务。
            } finally {
                synchronized (lock) {
                    runningPriority = null;
                    lock.notifyAll();
                }
            }
        }
    }

    @NonNull
    private Runnable nextTask() {
        if (!userQueue.isEmpty()) {
            runningPriority = Priority.USER;
            return userQueue.removeFirst();
        }
        if (!callbackQueue.isEmpty()) {
            runningPriority = Priority.STATE_CALLBACK;
            return callbackQueue.removeFirst();
        }
        runningPriority = Priority.GUARDIAN;
        return guardianQueue.removeFirst();
    }

    private boolean allQueuesEmpty() {
        return userQueue.isEmpty() && callbackQueue.isEmpty() && guardianQueue.isEmpty();
    }

    @NonNull
    private ArrayDeque<Runnable> queue(@NonNull Priority priority) {
        if (priority == Priority.USER) return userQueue;
        if (priority == Priority.STATE_CALLBACK) return callbackQueue;
        return guardianQueue;
    }

    @NonNull
    private static Thread daemonThread(@NonNull Runnable runnable, @NonNull String name) {
        Thread thread = new Thread(runnable, name);
        thread.setDaemon(true);
        return thread;
    }
}
