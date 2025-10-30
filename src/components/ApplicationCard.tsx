import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User as UserIcon, Video, Check, X } from "lucide-react";
import Icon from '@mdi/react';
import { mdiMicrosoftTeams } from '@mdi/js';

export interface Application {
  id: number;
  vacancyName: string;
  status: {
    pending: 'rejected' | 'pending' | 'done';
    shortlisting: 'rejected' | 'pending' | 'done';
    interview: 'rejected' | 'pending' | 'done';
  };
  interviewDetails?: {
    date: string;
    time: string;
    interviewers: string[];
    meetingLink: string;
    type: string;
  };
}

interface ApplicationCardProps {
  application: Application;
}

export const ApplicationCard = ({ application }: ApplicationCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done': return 'bg-green-600';
      case 'pending': return 'bg-yellow-500';
      case 'rejected': return 'bg-red-600';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'done': return 'Done';
      case 'pending': return 'Pending';
      case 'rejected': return 'Rejected';
      default: return 'Unknown';
    }
  };

  const isInterviewPending = application.status.interview === 'pending';

  return (
    <Card className="p-6 bg-neutral-900 border border-neutral-700 text-white">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">{application.vacancyName}</h3>
        </div>

        {/* Status Blockchain */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
          {/* Pending Circle */}
          <div className="flex flex-col items-center space-y-2">
            <div className={`w-16 h-16 rounded-full ${getStatusColor(application.status.pending)} flex items-center justify-center text-white text-sm font-bold border-2 border-neutral-700`}>
              {application.status.pending === 'done' ? <Check size={20} /> : application.status.pending === 'rejected' ? <X size={20} /> : <Clock size={20} />}
            </div>
            <span className="text-xs text-neutral-400">Pending</span>
            <span className="text-xs text-neutral-300">{getStatusText(application.status.pending)}</span>
          </div>

          {/* Connection Line to Shortlisting */}
          {application.status.pending === 'done' && (
            <div className="flex items-center">
              <div className="w-8 sm:w-12 h-1 bg-green-500 relative">
                <div className="absolute right-0 top-0 w-0 h-0 border-l-4 border-l-green-500 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
              </div>
            </div>
          )}

          {/* Shortlisting Circle */}
          {application.status.pending === 'done' && (
            <div className="flex flex-col items-center space-y-2">
              <div className={`w-16 h-16 rounded-full ${getStatusColor(application.status.shortlisting)} flex items-center justify-center text-white text-sm font-bold border-2 border-neutral-700`}>
                {application.status.shortlisting === 'done' ? <Check size={20} /> : application.status.shortlisting === 'rejected' ? <X size={20} /> : <Clock size={20} />}
              </div>
              <span className="text-xs text-neutral-400">Shortlisting</span>
              <span className="text-xs text-neutral-300">{getStatusText(application.status.shortlisting)}</span>
            </div>
          )}

          {/* Connection Line to Interview */}
          {application.status.shortlisting === 'done' && (
            <div className="flex items-center">
              <div className="w-8 sm:w-12 h-1 bg-green-500 relative">
                <div className="absolute right-0 top-0 w-0 h-0 border-l-4 border-l-green-500 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
              </div>
            </div>
          )}

          {/* Interview Circle */}
          {application.status.shortlisting === 'done' && (
            <div className="flex flex-col items-center space-y-2">
              <div className={`w-16 h-16 rounded-full ${getStatusColor(application.status.interview)} flex items-center justify-center text-white text-sm font-bold border-2 border-neutral-700`}>
                {application.status.interview === 'done' ? <Check size={20} /> : application.status.interview === 'rejected' ? <X size={20} /> : <Clock size={20} />}
              </div>
              <span className="text-xs text-neutral-400">Interview</span>
              <span className="text-xs text-neutral-300">{getStatusText(application.status.interview)}</span>
            </div>
          )}
        </div>

        {/* Interview Details */}
        {isInterviewPending && application.interviewDetails && (
          <div className="bg-neutral-800 p-4 rounded-lg space-y-3 max-w-md">
            <h4 className="font-semibold text-lg">{application.interviewDetails.type}</h4>
            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-neutral-400" />
                <span className="text-sm">{application.interviewDetails.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-neutral-400" />
                <span className="text-sm">{application.interviewDetails.time}</span>
              </div>
              <div className="flex items-center space-x-2">
                <UserIcon className="w-4 h-4 text-neutral-400" />
                <span className="text-sm">Interviewers: {application.interviewDetails.interviewers.join(', ')}</span>
              </div>
            </div>
            <Button
              onClick={() => window.open(application.interviewDetails!.meetingLink, '_blank')}
              className="w-full bg-[#464EB8] hover:bg-[#3B44A1] text-white flex items-center justify-center gap-2"
            >
              <Icon path={mdiMicrosoftTeams} size={0.8} />
              Join MS Teams Meeting
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};
