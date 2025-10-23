import pandas as pd
from django.core.management.base import BaseCommand
from iplapi.models import Match, Delivery
from django.db import transaction

class Command(BaseCommand):
    help = "Load matches.csv and deliveries.csv into DB"

    def add_arguments(self, parser):
        parser.add_argument('--matches', required=True)
        parser.add_argument('--deliveries', required=True)

    def handle(self, *args, **options):
        matches_path = options['matches']
        deliveries_path = options['deliveries']

        matches_df = pd.read_csv(matches_path)
        deliveries_df = pd.read_csv(deliveries_path)

        with transaction.atomic():
            Match.objects.all().delete()
            Delivery.objects.all().delete()

            match_objs = []
            for _, r in matches_df.iterrows():
                m = Match(
                    id=int(r['id']),
                    season=int(r['season']) if not pd.isna(r['season']) else None,
                    city=r.get('city'),
                    date=r.get('date'),
                    team1=r.get('team1'),
                    team2=r.get('team2'),
                    toss_winner=r.get('toss_winner'),
                    toss_decision=r.get('toss_decision'),
                    result=r.get('result'),
                    dl_applied=int(r['dl_applied']) if not pd.isna(r['dl_applied']) else None,
                    winner=r.get('winner'),
                    win_by_runs=int(r['win_by_runs']) if not pd.isna(r['win_by_runs']) else None,
                    win_by_wickets=int(r['win_by_wickets']) if not pd.isna(r['win_by_wickets']) else None,
                    player_of_match=r.get('player_of_match'),
                    venue=r.get('venue'),
                    umpire1=r.get('umpire1'),
                    umpire2=r.get('umpire2'),
                    umpire3=r.get('umpire3')
                )
                match_objs.append(m)
            Match.objects.bulk_create(match_objs, batch_size=1000)

            match_map = {m.id: m for m in Match.objects.all()}

            delivery_objs = []
            for _, r in deliveries_df.iterrows():
                mid = int(r['match_id'])
                m = match_map.get(mid)
                d = Delivery(
                    match=m,
                    inning=int(r['inning']) if not pd.isna(r['inning']) else None,
                    batting_team=r.get('batting_team'),
                    bowling_team=r.get('bowling_team'),
                    over=int(r['over']) if not pd.isna(r['over']) else None,
                    ball=int(r['ball']) if not pd.isna(r['ball']) else None,
                    batsman=r.get('batsman'),
                    non_striker=r.get('non_striker'),
                    bowler=r.get('bowler'),
                    is_super_over=int(r['is_super_over']) if not pd.isna(r['is_super_over']) else None,
                    wide_runs=int(r['wide_runs']) if not pd.isna(r['wide_runs']) else None,
                    bye_runs=int(r['bye_runs']) if not pd.isna(r['bye_runs']) else None,
                    legbye_runs=int(r['legbye_runs']) if not pd.isna(r['legbye_runs']) else None,
                    noball_runs=int(r['noball_runs']) if not pd.isna(r['noball_runs']) else None,
                    penalty_runs=int(r['penalty_runs']) if not pd.isna(r['penalty_runs']) else None,
                    batsman_runs=int(r['batsman_runs']) if not pd.isna(r['batsman_runs']) else None,
                    extra_runs=int(r['extra_runs']) if not pd.isna(r['extra_runs']) else None,
                    total_runs=int(r['total_runs']) if not pd.isna(r['total_runs']) else None,
                    player_dismissed=r.get('player_dismissed'),
                    dismissal_kind=r.get('dismissal_kind'),
                    fielder=r.get('fielder')
                )
                delivery_objs.append(d)

            Delivery.objects.bulk_create(delivery_objs, batch_size=2000)

        self.stdout.write(self.style.SUCCESS('CSV loaded successfully'))
