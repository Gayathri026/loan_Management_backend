package com.example.loan_demo.loan.dto;

public class DashboardResponse {

    private long totalLoans;
    private long activeLoans;
    private long closedLoans;

    private long totalOverdueEmis;
    private double totalPendingAmount;
    private double totalCollectedAmount;

    public long getTotalLoans() { return totalLoans; }
    public void setTotalLoans(long totalLoans) { this.totalLoans = totalLoans; }

    public long getActiveLoans() { return activeLoans; }
    public void setActiveLoans(long activeLoans) { this.activeLoans = activeLoans; }

    public long getClosedLoans() { return closedLoans; }
    public void setClosedLoans(long closedLoans) { this.closedLoans = closedLoans; }

    public long getTotalOverdueEmis() { return totalOverdueEmis; }
    public void setTotalOverdueEmis(long totalOverdueEmis) { this.totalOverdueEmis = totalOverdueEmis; }

    public double getTotalPendingAmount() { return totalPendingAmount; }
    public void setTotalPendingAmount(double totalPendingAmount) { this.totalPendingAmount = totalPendingAmount; }

    public double getTotalCollectedAmount() { return totalCollectedAmount; }
    public void setTotalCollectedAmount(double totalCollectedAmount) { this.totalCollectedAmount = totalCollectedAmount; }
}