from django.urls import path
from .views import MatchesPerYear, WinsPerTeamPerSeason, ExtraRunsPerTeam, TopEconomicalBowlers, MatchesPlayedWon

urlpatterns = [
    path('matches-per-year/', MatchesPerYear.as_view()),
    path('wins-per-season/', WinsPerTeamPerSeason.as_view()),
    path('extra-runs/<int:year>/', ExtraRunsPerTeam.as_view()),
    path('top-economy/<int:year>/', TopEconomicalBowlers.as_view()),
    path('played-vs-won/<int:year>/', MatchesPlayedWon.as_view()),
]
