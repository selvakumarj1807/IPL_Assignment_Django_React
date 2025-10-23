from django.shortcuts import render

# Create your views here.
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Count, Sum, F, FloatField
from django.db.models.functions import Cast
from .models import Match, Delivery
from collections import OrderedDict

# 1: matches per year
class MatchesPerYear(APIView):
    def get(self, request):
        qs = Match.objects.values('season').annotate(matches=Count('id')).order_by('season')
        data = [{'season': r['season'], 'matches': r['matches']} for r in qs]
        return Response(data)

# 2: stacked wins per team over all years
class WinsPerTeamPerSeason(APIView):
    def get(self, request):
        qs = Match.objects.values('season', 'winner').annotate(wins=Count('id')).order_by('season')
        seasons = sorted(set([r['season'] for r in qs]))
        teams = sorted(set([r['winner'] for r in qs if r['winner']]))
        result = []
        for s in seasons:
            row = {'season': s}
            season_qs = [r for r in qs if r['season'] == s]
            team_map = {r['winner']: r['wins'] for r in season_qs}
            for t in teams:
                row[t] = team_map.get(t, 0)
            result.append(row)
        return Response({'seasons': seasons, 'teams': teams, 'data': result})

# 3: extra runs conceded per team for a given year
class ExtraRunsPerTeam(APIView):
    def get(self, request, year):
        mids = Match.objects.filter(season=year).values_list('id', flat=True)
        qs = Delivery.objects.filter(match_id__in=mids).values('bowling_team').annotate(extra_runs_sum=Sum('extra_runs')).order_by('-extra_runs_sum')
        return Response(list(qs))

# 4: top economical bowlers for a given year
class TopEconomicalBowlers(APIView):
    def get(self, request, year):
        mids = Match.objects.filter(season=year).values_list('id', flat=True)
        ds = Delivery.objects.filter(match_id__in=mids)
        agg = ds.values('bowler').annotate(
            runs_conceded=Sum('total_runs'),
            balls=Count('id')
        ).exclude(bowler__isnull=True)
        result = []
        for r in agg:
            balls = r['balls'] or 0
            if balls == 0: continue
            overs = balls / 6.0
            economy = r['runs_conceded'] / overs if overs > 0 else None
            result.append({'bowler': r['bowler'], 'runs_conceded': r['runs_conceded'], 'balls': balls, 'economy': round(economy,2)})
        result_sorted = sorted(result, key=lambda x: x['economy'])[:20]
        return Response(result_sorted)

# 5: matches played vs matches won for each team for given year
class MatchesPlayedWon(APIView):
    def get(self, request, year):
        matches = Match.objects.filter(season=year)
        played_counts = {}
        for m in matches:
            for t in [m.team1, m.team2]:
                if not t: continue
                played_counts[t] = played_counts.get(t, 0) + 1
        win_qs = matches.values('winner').annotate(wins=Count('id'))
        wins = {r['winner']: r['wins'] for r in win_qs if r['winner']}
        result = []
        teams = sorted(set(list(played_counts.keys()) + list(wins.keys())))
        for t in teams:
            result.append({'team': t, 'played': played_counts.get(t, 0), 'won': wins.get(t, 0)})
        return Response(result)
